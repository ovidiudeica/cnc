#!/usr/bin/env python3
"""Prepared read-only verification. Run only in separately authorized post-deployment context."""
import argparse, hashlib, http.client, json, re, urllib.request, urllib.error
from urllib.parse import quote
from pathlib import Path
from distribution import contract, read_source, EXTRA_CSS
BASE='https://ovidiudeica.github.io/cnc/'
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None

def check_public(payload, entries, exclusions, commit, opener):
    failures=0
    for method,paths in [('GET',sorted(entries)),('HEAD',sorted([*exclusions,EXTRA_CSS]))]:
        for path in paths:
            url=BASE+quote(path,safe='/')+'?ppv='+commit
            record={'path':path,'method':method}
            try:
                request=urllib.request.Request(url,method=method,headers={'Cache-Control':'no-cache','Accept-Encoding':'identity'})
                try: response=opener.open(request,timeout=15)
                except urllib.error.HTTPError as e: response=e
                with response as r:
                    record.update(status=r.code,content_type=r.headers.get('Content-Type'),final_url=r.geturl())
                    if method=='HEAD':
                        # Do not open/read excluded response bodies, even on unexpected 200 or redirect.
                        ok=r.code in (404,410) and r.geturl()==url
                    else:
                        ok=r.code==200 and r.geturl()==url and r.headers.get('Content-Encoding','identity')=='identity'
                        if ok:
                            body=r.read(len(payload[path])+1)
                            record['sha256']=hashlib.sha256(body).hexdigest();ok=record['sha256']==entries[path] and len(body)==len(payload[path])
                    record['result']='PASS' if ok else 'FAIL'
            except (OSError,ValueError,http.client.HTTPException) as e: record.update(result='UNCONFIRMED',error=type(e).__name__)
            print(json.dumps(record,sort_keys=True));failures+=record['result']!='PASS'
    print(json.dumps({'positive':len(entries),'negative':len(exclusions)+1,'failures_or_unconfirmed':failures,'cache_scope':'cache-busting request only'}))
    return failures

def main():
    p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('commit');a=p.parse_args()
    if not re.fullmatch('[0-9a-f]{40}',a.commit): p.error('Exact commit required')
    entries,excluded=contract();payload=read_source(a.source,entries)
    raise SystemExit(1 if check_public(payload,entries,excluded,a.commit,urllib.request.build_opener(NoRedirect())) else 0)
if __name__=='__main__':main()
