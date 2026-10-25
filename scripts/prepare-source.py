# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Montpellier ECU
from pathlib import Path
import shutil,subprocess,json
r=Path(__file__).resolve().parent.parent
dest=r/'repository/mtp-blockchain-studio-community'
dest.mkdir(parents=True,exist_ok=True)
for folder in ['src','dist','licenses','docs','.github']:
    shutil.copytree(r/folder,dest/folder,dirs_exist_ok=True)
for folder,names in {'scripts':['control.mjs','protect.ps1','uninstall.ps1','restore-offline.mjs','package.py','prepare-source.py','finalize-release.py'],'tests':['run.mjs','wal.mjs','installation.mjs','premium-api.mjs','licenses.mjs','release-scan.mjs','nested-scan.py']}.items():
    (dest/folder).mkdir(exist_ok=True)
    for name in names:shutil.copy2(r/folder/name,dest/folder/name)
for p in list(r.glob('*.md'))+list(r.glob('*.cmd'))+[r/n for n in ['LICENSE','NOTICE','SBOM.json','distribution-manifest.json','.gitignore','package.json','package-lock.json','config.json','hardhat.config.mjs']]:
    shutil.copy2(p,dest/p.name)
if not (dest/'.git').exists():subprocess.run(['git','init','--initial-branch=main',str(dest)],check=True,capture_output=True)
subprocess.run(['git','-C',str(dest),'add','.'],check=True,capture_output=True)
remotes=subprocess.check_output(['git','-C',str(dest),'remote'],text=True).strip()
assert not remotes,'Unexpected remote'
head=subprocess.run(['git','-C',str(dest),'rev-parse','--verify','HEAD'],capture_output=True)
assert head.returncode!=0,'Unexpected committed history'
print(json.dumps({'filesStaged':len(subprocess.check_output(['git','-C',str(dest),'ls-files'],text=True).splitlines()),'remotes':0,'commits':0,'personalHistoryImported':False}))
