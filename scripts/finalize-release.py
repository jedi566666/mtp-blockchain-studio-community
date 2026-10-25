# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Montpellier ECU
from pathlib import Path
import zipfile,hashlib,json,subprocess,os
r=Path(__file__).resolve().parent.parent
portable=r/'artifacts/MTP-Blockchain-Studio-Community-V3.1-Windows-x64.zip'
tmp=portable.with_suffix('.finalizing')
def documentation(name):
    return ('/' not in name and name.endswith('.md')) or name in ['LICENSE','NOTICE','SBOM.json'] or name.startswith(('docs/','licenses/'))
def entry(z,name,data):
    info=zipfile.ZipInfo(name,(2026,10,25,0,0,0));info.compress_type=zipfile.ZIP_STORED if name.endswith(('.gz','.bz2','.xz','.crate','.part00','.part01','.part02')) else zipfile.ZIP_DEFLATED;info.create_system=0
    z.writestr(info,data)
payload=[]
with zipfile.ZipFile(portable) as old,zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as new:
    for item in old.infolist():
        name=item.filename
        if documentation(name):continue
        data=old.read(name)
        assert data==(r/name).read_bytes(),'Executable or dependency changed since package test: '+name
        assert not name.startswith(('userdata/','tests/','reports/','.npm-cache/','temp/'))
        entry(new,name,data);payload.append({'path':name,'sha256':hashlib.sha256(data).hexdigest()})
    documents=list(r.glob('*.md'))+[r/'LICENSE',r/'NOTICE',r/'SBOM.json']
    for folder in ['docs','licenses']:documents += [p for p in (r/folder).rglob('*') if p.is_file()]
    for p in sorted(documents):entry(new,p.relative_to(r).as_posix(),p.read_bytes())
os.replace(tmp,portable)
repo=r/'repository/mtp-blockchain-studio-community'
tracked=subprocess.check_output(['git','-C',str(repo),'ls-files','-z']).decode().split('\0')
source=r/'artifacts/MTP-Blockchain-Studio-Community-V3.1-Sources.zip'
with zipfile.ZipFile(source,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for name in sorted(n for n in tracked if n):
        assert not name.startswith(('.git/','node_modules/','runtime/','userdata/','reports/','temp/','artifacts/'))
        entry(z,name,(repo/name).read_bytes())
outputs=[]
for archive in [portable,source]:
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        count=len(z.infolist());size=sum(i.file_size for i in z.infolist())
    digest=hashlib.sha256(archive.read_bytes()).hexdigest()
    archive.with_suffix('.zip.sha256').write_text(digest+'  '+archive.name+'\n',encoding='ascii')
    outputs.append({'file':archive.name,'bytes':archive.stat().st_size,'uncompressedBytes':size,'files':count,'sha256':digest,'crc':'PASS'})
result={'archives':outputs,'testedExecutableAndDependencyPayloadUnchanged':True,'payloadFilesChecked':len(payload),'zipMetadata':'fixed timestamps, relative paths, no comments, no operator identity','publication':'NOT AUTHORIZED'}
(r/'reports/final-release.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result))
