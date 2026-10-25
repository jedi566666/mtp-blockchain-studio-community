# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Montpellier ECU
param([string]$InstallRoot)
$ErrorActionPreference='Stop'
$resolved=(Resolve-Path -LiteralPath $InstallRoot).Path.TrimEnd('\')
$manifest=Get-Content -LiteralPath (Join-Path $resolved 'package.json') -Raw | ConvertFrom-Json
if($manifest.name -ne 'mtp-blockchain-studio-community'){throw 'Dossier logiciel non reconnu'}
$lock=Join-Path $resolved 'userdata\instance.lock'
if(Test-Path -LiteralPath $lock){$serverId=[int](Get-Content -LiteralPath $lock);if(Get-Process -Id $serverId -ErrorAction SilentlyContinue){throw 'Arrêtez le Studio avant désinstallation.'}}
foreach($name in @('src','dist','scripts','runtime','node_modules')){
 $target=[IO.Path]::GetFullPath((Join-Path $resolved $name))
 if(!$target.StartsWith($resolved+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'Chemin hors installation'}
 if(Test-Path -LiteralPath $target){if((Get-Item -LiteralPath $target).Attributes -band [IO.FileAttributes]::ReparsePoint){throw 'Lien de répertoire interdit'};Remove-Item -LiteralPath $target -Recurse -Force}
}
foreach($name in @('Demarrer.cmd','Ouvrir.cmd','Arreter.cmd','config.json','package.json','package-lock.json','hardhat.config.mjs')){Remove-Item -LiteralPath (Join-Path $resolved $name) -Force -ErrorAction SilentlyContinue}
Write-Host 'Logiciel désinstallé. userdata, sauvegardes et documentation conservés.'
