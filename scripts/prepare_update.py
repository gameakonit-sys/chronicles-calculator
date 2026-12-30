#!/usr/bin/env python3
"""Generate release manifest after the owner uploads a verified signed release APK."""
import argparse, hashlib, json, pathlib, re, subprocess, urllib.parse
p=argparse.ArgumentParser();p.add_argument('apk',type=pathlib.Path);p.add_argument('--url',required=True);p.add_argument('--version-code',type=int,required=True);p.add_argument('--version-name',required=True);p.add_argument('--signer-sha256',required=True);p.add_argument('--change',action='append',required=True);p.add_argument('--output',type=pathlib.Path,default=pathlib.Path('update.json'));a=p.parse_args()
u=urllib.parse.urlparse(a.url)
assert u.scheme=='https' and u.netloc=='github.com' and u.path.startswith('/gameakonit-sys/chronicles-calculator/releases/download/'), 'Unexpected release URL'
assert a.apk.is_file() and a.apk.stat().st_size<=100*1024*1024, 'APK missing/too large'
cert=subprocess.check_output(['apksigner','verify','--print-certs',str(a.apk)],text=True)
assert re.search(r'Signer #1 certificate SHA-256 digest:\s*'+re.escape(a.signer_sha256.lower().replace(':','')),cert.lower(),re.I), 'Wrong signing certificate'
badging=subprocess.check_output(['aapt','dump','badging',str(a.apk)],text=True)
match=re.search(r"package: name='([^']+)' versionCode='([^']+)' versionName='([^']+)'",badging)
assert match and match.groups()==('com.gameakonit.aaccalculator',str(a.version_code),a.version_name), 'Wrong APK identity/version'
data={'enabled':True,'packageName':match[1],'versionCode':a.version_code,'versionName':a.version_name,'apkUrl':a.url,'sha256':hashlib.sha256(a.apk.read_bytes()).hexdigest(),'sizeBytes':a.apk.stat().st_size,'changes':a.change,'releaseNotes':'\n'.join('• '+c for c in a.change)}
a.output.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
