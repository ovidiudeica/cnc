#!/usr/bin/env python3
"""F5-specific static Pages package and verification; no deployment capability."""
import argparse, hashlib, io, json, sys, tarfile
from pathlib import Path
import stage_public_only as f9

HERE = Path(__file__).resolve().parent
EXTRA_CSS = 'assets/css/style.css'
TOTAL = 629320

def check(ok, msg):
    if not ok: raise f9.BoundaryError(msg)

def contract():
    m=(HERE/'F5-SHA256SUMS.txt').read_bytes(); e=(HERE/'excluded-paths.txt').read_bytes()
    check(f9.sha(m)==f9.MANIFEST_SHA and f9.sha(e)==f9.EXCLUSIONS_SHA,'Pinned inputs mismatch')
    entries=f9.parse_manifest(m); excluded=e.decode('ascii').splitlines()
    check(len(entries)==91 and len(excluded)==50,'Pinned counts mismatch')
    f9.check_boundary(entries,excluded)
    check(EXTRA_CSS not in entries,'Generated CSS in manifest')
    return entries, excluded

def unique_object(pairs):
    obj={}
    for key,value in pairs:
        check(key not in obj,'Duplicate JSON key: '+key)
        obj[key]=value
    return obj

def validate_payload(payload, entries):
    check(set(payload)==set(entries),'Payload path set mismatch')
    for p,b in payload.items(): check(f9.sha(b)==entries[p], 'Hash mismatch: '+p)
    resources=[p for p in payload if p.endswith('.json')]
    check(len(resources)==29,'JSON resource count mismatch')
    for name in resources:
        json.loads(payload[name].decode('utf-8'),object_pairs_hook=unique_object,
                   parse_constant=lambda value: check(False,'Nonfinite JSON number'))
    check(sum(map(len,payload.values()))==TOTAL,'Payload size mismatch')

def read_source(source, entries):
    source=f9.real_directory(source)
    f9.inventory(source, entries)
    payload={p:f9.read_exact(source,p,h) for p,h in entries.items()}
    validate_payload(payload,entries)
    return payload

def create_tar(output, payload, entries):
    validate_payload(payload, entries)
    with Path(output).open('xb') as out, tarfile.open(fileobj=out,mode='w',format=tarfile.USTAR_FORMAT) as tar:
        for p,b in sorted(payload.items()):
            member=tarfile.TarInfo('./'+p); member.size=len(b); member.mode=0o644
            member.uid=member.gid=member.mtime=0
            tar.addfile(member,io.BytesIO(b))

def verify_tar(source, entries):
    # Reject unexpected metadata, links, paths and sizes before opening any member.
    dirs={'/'.join(p.split('/')[:i]) for p in entries for i in range(1,len(p.split('/')))}
    files={}; seen=set(); seen_dirs=set()
    with tarfile.open(source,mode='r:') as tar:
        for m in tar:
            p=m.name.removeprefix('./')
            if m.isdir():
                if p in ('.',''): p='.'
                else: f9.safe_path(p)
                check(p=='.' or p in dirs,'Unexpected directory: '+p)
                check(p not in seen_dirs,'Duplicate directory: '+p);seen_dirs.add(p)
                continue
            f9.safe_path(p)
            check(m.isreg() and m.type in (tarfile.REGTYPE,tarfile.AREGTYPE),'Nonregular member: '+p)
            check(p not in seen and p in entries,'Duplicate or extra member: '+p); seen.add(p)
            check(not m.pax_headers and m.size>=0 and m.size<=TOTAL,'Unsupported metadata: '+p)
            files[p]=m
        check(set(files)==set(entries),'Archive path set mismatch')
        check(sum(m.size for m in files.values())==TOTAL,'Archive size mismatch')
        for p,m in files.items():
            with tar.extractfile(m) as stream: b=stream.read()
            check(f9.sha(b)==entries[p],'Archive hash mismatch: '+p)
    return {'status':'PASS_SCOPED_ARTIFACT','files':len(files),'bytes':TOTAL,'sha256':f9.sha(Path(source).read_bytes()),'publication_authorized':False}

def main():
    parser=argparse.ArgumentParser(); sub=parser.add_subparsers(dest='cmd',required=True)
    for name in ('verify-source','package'):
        p=sub.add_parser(name);p.add_argument('source',type=Path)
        if name=='package':p.add_argument('output',type=Path)
    p=sub.add_parser('verify-tar');p.add_argument('archive',type=Path)
    a=parser.parse_args(); entries,excluded=contract()
    if a.cmd=='verify-tar': result=verify_tar(a.archive,entries)
    else:
        payload=read_source(a.source,entries)
        if a.cmd=='package':
            check(a.source.resolve() not in a.output.resolve().parents,'Output inside payload')
            create_tar(a.output,payload,entries);result=verify_tar(a.output,entries)
        else: result={'status':'PASS_SCOPED_SOURCE','files':len(payload),'bytes':TOTAL,'publication_authorized':False}
    result['excluded_absent']=len(excluded);result['generated_css_absent']=True;print(json.dumps(result,sort_keys=True))

if __name__=='__main__': main()
