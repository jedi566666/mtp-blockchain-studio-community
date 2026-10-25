# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Montpellier ECU
param([ValidateSet('protect','unprotect')][string]$Mode)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Security
$inputBytes=[Convert]::FromBase64String([Console]::In.ReadToEnd())
$scope=[System.Security.Cryptography.DataProtectionScope]::CurrentUser
if($Mode -eq 'protect'){$result=[System.Security.Cryptography.ProtectedData]::Protect($inputBytes,$null,$scope)}else{$result=[System.Security.Cryptography.ProtectedData]::Unprotect($inputBytes,$null,$scope)}
[Console]::Out.Write([Convert]::ToBase64String($result))
