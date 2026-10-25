# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Montpellier ECU
from pathlib import Path
import sys,json,base64,hashlib,tarfile,io,re
r=Path(__file__).resolve().parent.parent
config=json.load(sys.stdin);needles=[base64.b64decode(n) for n in config['needles']];operator=config.get('operator','').encode().lower()
sha=lambda b:hashlib.sha256(b).hexdigest()
entries=[]
for row in json.loads((r/'licenses/solidity/build-source-inventory.json').read_text(encoding='utf-8')):
 if row.get('parts'):
  p=json.loads((r/row['path']).read_text(encoding='utf-8'));data=b''.join((r/'licenses/solidity/build-sources'/x['file']).read_bytes() for x in p['parts'])
 else:data=(r/row['path']).read_bytes()
 assert sha(data)==row['sha256'];entries.append((row['path'],data,row['source']))
source=r/'licenses/solidity/solidity_0.8.38.tar.gz';data=source.read_bytes();assert sha(data)=='a96f89d20525724acd9717032a0315466078c0176d5d13016d81f4cc81fd4115';entries.append((source.relative_to(r).as_posix(),data,'Official Solidity source release'))
for row in json.loads((r/'licenses/native/edr-crate-inventory.json').read_text(encoding='utf-8')):
 if row.get('correspondingSource'):
  data=(r/row['correspondingSource']).read_bytes();assert sha(data)==row['sha256'];entries.append((row['correspondingSource'],data,row['source']))
failures=[];public=[];archives=[];total=0;scanned=0
for name,data,origin in entries:
 count=0;size=0
 with tarfile.open(fileobj=io.BytesIO(data),mode='r|*') as archive:
  for member in archive:
   if not member.isfile():continue
   content=archive.extractfile(member).read();count+=1;size+=len(content)
   if any(n in content for n in needles):failures.append({'archive':name,'file':member.name,'reason':'Generated local secret match'})
   if len(operator)>=4 and operator in content.lower():failures.append({'archive':name,'file':member.name,'reason':'Local operator identifier'})
   if re.search(rb'-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----',content):public.append({'archive':name,'file':member.name,'sha256':sha(content),'classification':'Public upstream source test fixture or key marker; original archive hash verified; no local generated secret match'})
 archives.append({'archive':name,'sha256':sha(data),'files':count,'bytesScanned':size,'origin':origin});total+=count;scanned+=size
result={'status':'FAIL' if failures else 'PASS','archives':archives,'filesScanned':total,'bytesScanned':scanned,'generatedSecretsCompared':len(needles),'failures':failures,'publicUpstreamKeyMarkers':public,'scope':'All regular files inside the supplied tar/crate source archives, without executing or extracting them. Public upstream cryptographic test material retained unchanged; nested compressed test fixtures are scanned as bytes, not recursively expanded.'}
(r/'reports/nested-source-scan.json').write_text(json.dumps(result,indent=2),encoding='utf-8');print(json.dumps({'status':result['status'],'archives':len(archives),'files':total,'bytes':scanned,'publicUpstreamKeyMarkers':len(public),'failures':failures}));sys.exit(bool(failures))
