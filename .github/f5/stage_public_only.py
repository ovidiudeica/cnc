#!/usr/bin/env python3
"""Pinned F5 public-only staging, local only. No network, no archive extraction."""
import argparse, hashlib, json, os, re, shutil, stat, tempfile
from pathlib import Path

MANIFEST_SHA = 'dcfcd27b34026478fb3363ad0ef24526198d484faebb892c8b0d6744a4b5063e'
EXCLUSIONS_SHA = '52373316bd0acf44cd5df292cf0d6f0b0445d18d269beb7c76157fc35f6eaaa8'
class BoundaryError(ValueError): pass

def sha(b): return hashlib.sha256(b).hexdigest()
def safe_path(p):
    if not isinstance(p,str) or not p or not all(re.fullmatch(r'[A-Za-z0-9_][A-Za-z0-9_.-]*', x) and not x.endswith('.') and x.split('.')[0].upper() not in {'CON','PRN','AUX','NUL',*(f'COM{i}' for i in range(1,10)),*(f'LPT{i}' for i in range(1,10))} for x in p.split('/')):
        raise BoundaryError('Unsafe relative path')
    return p

def check_paths(paths):
    seen=set()
    for p in paths:
        safe_path(p)
        if p.casefold() in seen: raise BoundaryError('Duplicate/case collision')
        seen.add(p.casefold())
    for p in seen:
        if any('/'.join(p.split('/')[:i]) in seen for i in range(1,len(p.split('/')))):
            raise BoundaryError('File/directory conflict')

def parse_manifest(data):
    entries={}
    for line in data.decode('ascii').splitlines():
        m=re.fullmatch(r'([0-9a-f]{64})  (.+)',line)
        if not m: raise BoundaryError('Invalid manifest row')
        digest,p=m.groups(); safe_path(p)
        if p in entries: raise BoundaryError('Duplicate path')
        entries[p]=digest
    check_paths(entries)
    return entries

def check_boundary(entries, excluded):
    check_paths(entries); check_paths(excluded)
    if {p.casefold() for p in entries} & {p.casefold() for p in excluded}: raise BoundaryError('Excluded path in manifest')

def real_directory(path):
    p=Path(os.path.abspath(path))
    if p.resolve(strict=True)!=p or not p.is_dir(): raise BoundaryError('Root or ancestor is not a real directory')
    return p

def inventory(root, entries):
    root=real_directory(root)
    expected=set(entries); dirs={str(Path(p).parent).replace(os.sep,'/') for p in expected}; dirs.discard('.')
    dirs|={ '/'.join(p.split('/')[:i]) for p in expected for i in range(1,len(p.split('/')))}
    found=set()
    def walk(d,prefix=''):
        with os.scandir(d) as scan:
            for x in scan:
                p=prefix+x.name; safe_path(p)
                s=os.lstat(x.path)
                if getattr(s,'st_file_attributes',0) & 0x400: raise BoundaryError('Reparse point: '+p)
                if stat.S_ISDIR(s.st_mode):
                    if p not in dirs: raise BoundaryError('Unexpected directory: '+p)
                    walk(Path(d)/x.name,p+'/')
                elif stat.S_ISREG(s.st_mode) and s.st_nlink==1:
                    if p not in expected: raise BoundaryError('Unexpected file: '+p)
                    found.add(p)
                else: raise BoundaryError('Unsupported entry: '+p)
    walk(root)
    if found!=expected: raise BoundaryError('Missing expected file(s)')
    return found

def open_regular(f):
    if os.name != 'nt':
        return os.open(f,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    # Open the reparse point itself. Do not follow links or allow concurrent
    # writes/deletes. read_exact checks the opened file ID against lstat.
    import ctypes, msvcrt
    from ctypes import wintypes as w
    kernel=ctypes.WinDLL('kernel32',use_last_error=True)
    create=kernel.CreateFileW
    create.argtypes=[w.LPCWSTR,w.DWORD,w.DWORD,w.LPVOID,w.DWORD,w.DWORD,w.HANDLE]
    create.restype=w.HANDLE
    handle=create(str(f),0x80000000,1,None,3,0x00200000,None)
    if handle==w.HANDLE(-1).value: raise ctypes.WinError(ctypes.get_last_error())
    try:
        return msvcrt.open_osfhandle(handle,os.O_RDONLY|os.O_BINARY)
    except BaseException:
        kernel.CloseHandle(w.HANDLE(handle))
        raise

def read_exact(root,p,digest):
    f=root/p
    if f.resolve(strict=True)!=f: raise BoundaryError('Linked path')
    st=f.lstat()
    if not stat.S_ISREG(st.st_mode) or st.st_nlink!=1: raise BoundaryError('Nonregular or linked source')
    with os.fdopen(open_regular(f),'rb') as h:
        opened=os.fstat(h.fileno())
        if (opened.st_dev,opened.st_ino)!=(st.st_dev,st.st_ino) or not stat.S_ISREG(opened.st_mode) or opened.st_nlink!=1: raise BoundaryError('Source changed')
        data=h.read()
        after=os.fstat(h.fileno())
        if (after.st_size,after.st_mtime_ns,after.st_ctime_ns)!=(opened.st_size,opened.st_mtime_ns,opened.st_ctime_ns): raise BoundaryError('Source changed during read')
    if sha(data)!=digest: raise BoundaryError('Hash mismatch: '+p)
    return data

def stage(source, parent, entries, excluded):
    check_boundary(entries,excluded)
    source=real_directory(source); parent=real_directory(parent)
    if parent==source or source in parent.parents: raise BoundaryError('Destination inside source')
    inventory(source,entries) # metadata only; reject extras before reading bytes
    # Read only admitted paths; keep exact bytes verified before making destination.
    payload={p:read_exact(source,p,h) for p,h in entries.items()}
    root=Path(tempfile.mkdtemp(prefix='public-only-',dir=parent))
    try:
        for p,b in payload.items():
            f=root/p; f.parent.mkdir(parents=True,exist_ok=True)
            with f.open('xb') as h: h.write(b)
        actual=inventory(root,entries)
        for p,h in entries.items(): read_exact(root,p,h)
        if actual & set(excluded): raise BoundaryError('Excluded path in staging')
        return {'status':'PASS_SCOPED_LOCAL_STAGING','staging_directory':str(root),'paths_verified':len(actual),'hashes_verified':len(actual),'excluded_absent':len(excluded),'payload_bytes':sum(map(len,payload.values())),'publication_authorized':False,'release_eligible':False}
    except BaseException:
        shutil.rmtree(root); raise

def main():
    a=argparse.ArgumentParser(description=__doc__); a.add_argument('--source',required=True); a.add_argument('--output-parent',required=True); args=a.parse_args()
    here=Path(__file__).resolve().parent; m=(here/'F5-SHA256SUMS.txt').read_bytes(); e=(here/'excluded-paths.txt').read_bytes()
    if sha(m)!=MANIFEST_SHA or sha(e)!=EXCLUSIONS_SHA: raise BoundaryError('Pinned input identity mismatch')
    entries=parse_manifest(m); excluded=e.decode('ascii').splitlines()
    if len(entries)!=91 or len(excluded)!=50: raise BoundaryError('Pinned counts mismatch')
    print(json.dumps(stage(args.source,args.output_parent,entries,excluded),indent=2))
if __name__=='__main__': main()
