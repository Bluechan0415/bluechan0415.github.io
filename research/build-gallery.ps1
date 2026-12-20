#requires -Version 5.1
<#
.SYNOPSIS
  One-command reproducible rebuild of the Flandre fan-shrine image gallery,
  manifest, credits and verification reports.

.DESCRIPTION
  Runs, in order:
    1. research/process-images.ps1   resize / composite / JPEG encode (System.Drawing) -> 44 JPEGs
    2. research/build-manifest.cjs   -> data/gallery.json + research/credits.md
    3. research/verify-images.ps1    System.Drawing re-open, dimensions, budgets, content-match
    4. research/verify-manifest.cjs  JSON.parse, plan fidelity, JPEG headers, credits coverage

  Stops at the first failure and exits with that step's exit code.

.EXAMPLE
  powershell -NoProfile -ExecutionPolicy Bypass -File research/build-gallery.ps1
#>
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$ScriptDir = $PSScriptRoot
if (-not $ScriptDir) { $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path }
$root = Split-Path -Parent $ScriptDir

$steps = @(
  @{ Name = '1/4 process images';   Kind = 'ps1'; File = (Join-Path $ScriptDir 'process-images.ps1') },
  @{ Name = '2/4 build manifest';   Kind = 'node'; File = (Join-Path $ScriptDir 'build-manifest.cjs') },
  @{ Name = '3/4 verify images';    Kind = 'ps1'; File = (Join-Path $ScriptDir 'verify-images.ps1') },
  @{ Name = '4/4 verify manifest';  Kind = 'node'; File = (Join-Path $ScriptDir 'verify-manifest.cjs') }
)

foreach ($step in $steps) {
  Write-Output ''
  Write-Output ("========== {0}: {1} ==========" -f $step.Name, (Split-Path -Leaf $step.File))
  if ($step.Kind -eq 'ps1') {
    & powershell -NoProfile -ExecutionPolicy Bypass -File $step.File
  } else {
    & node $step.File
  }
  $code = $LASTEXITCODE
  if ($code -ne 0) {
    Write-Output ("FAILED at {0} (exit code {1})" -f $step.Name, $code)
    exit $code
  }
}

Write-Output ''
Write-Output '========== Gallery rebuild complete: all checks passed =========='
Write-Output ("Manifest: {0}" -f (Join-Path $root 'data\gallery.json'))
Write-Output ("Credits:  {0}" -f (Join-Path $ScriptDir 'credits.md'))
Write-Output ("Reports:  {0}" -f (Join-Path $ScriptDir 'verification-images.json'))
Write-Output ("          {0}" -f (Join-Path $ScriptDir 'verification-manifest.json'))
exit 0
