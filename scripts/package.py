# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Montpellier ECU
from pathlib import Path
import hashlib,json,zipfile
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'artifacts'
OUT.mkdir(exist_ok=True)
(ROOT/'reports').mkdir(exist_ok=True)
NAME='MTP-Blockchain-Studio-Community-V3.1-Windows-x64.zip'
FILES=[]
EXCLUDED=set(json.loads((ROOT/'distribution-manifest.json').read_text())['excludedPackages'])
for folder in ['src','dist','runtime','node_modules','licenses','docs']:
    for p in (ROOT/folder).rglob('*'):
        if not p.is_file():continue
        rel=p.relative_to(ROOT).as_posix()
        if folder=='node_modules' and any(rel.startswith('node_modules/'+name+'/') for name in EXCLUDED):continue
        FILES.append(p)
FILES += [ROOT/'scripts'/n for n in ['control.mjs','protect.ps1','uninstall.ps1','restore-offline.mjs']]
FILES += list(ROOT.glob('*.md'))+list(ROOT.glob('*.cmd'))
FILES += [ROOT/n for n in ['LICENSE','NOTICE','SBOM.json','distribution-manifest.json','package.json','package-lock.json','config.json','hardhat.config.mjs']]
manifest=[]
with zipfile.ZipFile(OUT/NAME,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for p in sorted(FILES):
        rel=p.relative_to(ROOT).as_posix();data=p.read_bytes()
        info=zipfile.ZipInfo(rel,(2026,10,25,0,0,0));info.compress_type=zipfile.ZIP_STORED if rel.endswith(('.gz','.bz2','.xz','.crate','.part00','.part01','.part02')) else zipfile.ZIP_DEFLATED;info.create_system=0
        z.writestr(info,data)
        manifest.append({'path':rel,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()})
(ROOT/'reports/package-files.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
result={'file':NAME,'files':len(manifest),'bytes':(OUT/NAME).stat().st_size,'sha256':hashlib.sha256((OUT/NAME).read_bytes()).hexdigest()}
(ROOT/'reports/package.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result))
