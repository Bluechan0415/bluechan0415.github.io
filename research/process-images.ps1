#requires -Version 5.1
<#
.SYNOPSIS
  Builds the production image set for the Flandre fan shrine from research/asset-plan.json.

.DESCRIPTION
  Reads the 20 gallery entries, the hero and the featured skin from research/asset-plan.json,
  then produces:
    assets/images/full/<slug>.jpg      longest side <= 1600 px, JPEG q~86 (budget <= 900 KB)
    assets/images/thumbs/<slug>.jpg    longest side <=  720 px, JPEG q~80 (budget <= 250 KB)
    assets/images/hero.jpg             width 2000 px, JPEG q~78
    assets/images/hero-mobile.jpg      width 1200 px, JPEG q~82
    assets/images/og.jpg               1200x630 centre crop of the hero source, JPEG q~84
    assets/images/featured-skin.jpg    max 1500 px tall, JPEG q~78
  and research/processed-images.json with the actual dimensions / byte sizes for the
  manifest builder (research/build-manifest.cjs).

  All images are flattened onto warm cream #f5f0e6 before JPEG encoding, which composites
  any alpha channel (PNG sources) and guarantees a 24-bit RGB sRGB output. All raw ICC
  profiles were probed and are sRGB (see research/probe-icc.cjs). Resizing uses GDI+
  HighQualityBicubic with progressive 2x reduction for large downscales and no upscaling.
  Files are read with Image.FromFile, encoded with ImageCodecInfo + quality EncoderParameter.
#>
[CmdletBinding()]
param(
  [string]$ProjectRoot = ''
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

# $PSScriptRoot can be empty while parameter defaults are evaluated; resolve it here.
$ScriptDir = $PSScriptRoot
if (-not $ScriptDir) { $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path }
if (-not $ProjectRoot) { $ProjectRoot = Split-Path -Parent $ScriptDir }

$script:Root       = $ProjectRoot
$script:RawDir     = Join-Path $ProjectRoot 'assets\images\raw'
$script:ImagesDir  = Join-Path $ProjectRoot 'assets\images'
$script:FullDir    = Join-Path $ProjectRoot 'assets\images\full'
$script:ThumbDir   = Join-Path $ProjectRoot 'assets\images\thumbs'
$script:PlanPath   = Join-Path $ScriptDir 'asset-plan.json'
$script:ReportPath = Join-Path $ScriptDir 'processed-images.json'

$script:Cream = [System.Drawing.Color]::FromArgb(255, 0xF5, 0xF0, 0xE6)   # #f5f0e6
$script:JpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
if (-not $script:JpegCodec) { throw 'No JPEG encoder available in System.Drawing.' }

# Byte budgets: use decimal KB so a file passes whether KB means 1000 or 1024 bytes.
$script:FullBudgetBytes  = 900 * 1000   # "> 900 KB" rejected
$script:ThumbBudgetBytes = 250 * 1000   # "> 250 KB" rejected

foreach ($dir in @($script:FullDir, $script:ThumbDir)) {
  if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
}

function Get-RoundedInt([double]$Value) {
  return [int][Math]::Floor($Value + 0.5)
}

# Fit inside MaxLong preserving aspect ratio; never upscale.
function Get-FitLong {
  param([int]$Width, [int]$Height, [int]$MaxLong)
  $longSide = [Math]::Max($Width, $Height)
  if ($longSide -le $MaxLong) { return @($Width, $Height) }
  if ($Width -ge $Height) {
    return @($MaxLong, [Math]::Max(1, (Get-RoundedInt ($Height * $MaxLong / $Width))))
  }
  return @([Math]::Max(1, (Get-RoundedInt ($Width * $MaxLong / $Height))), $MaxLong)
}

function Set-QualityGraphics([System.Drawing.Graphics]$Graphics) {
  $Graphics.CompositingMode    = [System.Drawing.Drawing2D.CompositingMode]::SourceOver
  $Graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $Graphics.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $Graphics.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $Graphics.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
}

# Exact 1:1 copy of an opaque RGB source onto a cream-filled 24bpp canvas (no resampling).
function Copy-OpaqueToCream {
  param([System.Drawing.Image]$Source)
  $bmp = New-Object System.Drawing.Bitmap($Source.Width, $Source.Height, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  try {
    $g.Clear($script:Cream)
    $g.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceOver
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::None
    $g.DrawImageUnscaled($Source, 0, 0)
  } catch {
    $g.Dispose(); $bmp.Dispose(); throw
  }
  $g.Dispose()
  return $bmp
}

# Draw a source region (SrcX..SrcY, SrcW x SrcH) onto a cream-filled 24bpp canvas of
# DstW x DstH with high-quality bicubic resampling. Alpha is composited over the cream.
function Draw-ImageRegion {
  param(
    [System.Drawing.Image]$Source,
    [int]$SrcX, [int]$SrcY, [int]$SrcW, [int]$SrcH,
    [int]$DstW, [int]$DstH
  )
  $bmp = New-Object System.Drawing.Bitmap($DstW, $DstH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $attr = New-Object System.Drawing.Imaging.ImageAttributes
  try {
    Set-QualityGraphics $g
    $g.Clear($script:Cream)
    $attr.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
    $dest = New-Object System.Drawing.Rectangle(0, 0, $DstW, $DstH)
    $g.DrawImage($Source, $dest, $SrcX, $SrcY, $SrcW, $SrcH, [System.Drawing.GraphicsUnit]::Pixel, $attr)
  } catch {
    $attr.Dispose(); $g.Dispose(); $bmp.Dispose(); throw
  }
  $attr.Dispose()
  $g.Dispose()
  return $bmp
}

# Scale to the exact target dimensions. Large reductions are done in progressive 2x
# steps (each drawn with HighQualityBicubic) to avoid aliasing. Never upscales.
function Resize-Stepped {
  param(
    [System.Drawing.Image]$Source,
    [int]$TargetW,
    [int]$TargetH,
    [switch]$AllowUpscale
  )
  if (-not $AllowUpscale -and ($TargetW -gt $Source.Width -or $TargetH -gt $Source.Height)) {
    throw "Upscale requested: $($Source.Width)x$($Source.Height) -> ${TargetW}x${TargetH}"
  }
  if ($Source.Width -eq $TargetW -and $Source.Height -eq $TargetH -and
      $Source.PixelFormat -eq [System.Drawing.Imaging.PixelFormat]::Format24bppRgb) {
    return (Copy-OpaqueToCream -Source $Source)
  }

  $steps = New-Object System.Collections.ArrayList
  $cw = $Source.Width
  $ch = $Source.Height
  while (($cw -gt (2 * $TargetW)) -or ($ch -gt (2 * $TargetH))) {
    $cw = [int][Math]::Ceiling($cw / 2.0)
    $ch = [int][Math]::Ceiling($ch / 2.0)
    if ($cw -lt $TargetW) { $cw = $TargetW }
    if ($ch -lt $TargetH) { $ch = $TargetH }
    [void]$steps.Add(@($cw, $ch))
  }

  $current = $Source
  $ownsCurrent = $false
  foreach ($step in $steps) {
    $next = Draw-ImageRegion -Source $current -SrcX 0 -SrcY 0 -SrcW $current.Width -SrcH $current.Height -DstW $step[0] -DstH $step[1]
    if ($ownsCurrent) { $current.Dispose() }
    $current = $next
    $ownsCurrent = $true
  }
  $final = Draw-ImageRegion -Source $current -SrcX 0 -SrcY 0 -SrcW $current.Width -SrcH $current.Height -DstW $TargetW -DstH $TargetH
  if ($ownsCurrent) { $current.Dispose() }
  return $final
}

# Encode to JPEG at StartQuality; if the file exceeds MaxBytes, step quality down by 3
# (never below MinQuality). Returns metadata and writes the file.
function Save-JpegWithBudget {
  param(
    [System.Drawing.Bitmap]$Bitmap,
    [string]$Path,
    [int]$StartQuality,
    [int]$MaxBytes = 0,
    [int]$MinQuality = 35
  )
  $quality = $StartQuality
  $bytes = $null
  while ($true) {
    $ms = New-Object System.IO.MemoryStream
    try {
      $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
      $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)
      $Bitmap.Save($ms, $script:JpegCodec, $ep)
      $ep.Param[0].Dispose()
      $ep.Dispose()
      $bytes = $ms.ToArray()
    } finally {
      $ms.Dispose()
    }
    if ($MaxBytes -le 0 -or $bytes.Length -le $MaxBytes -or $quality -le $MinQuality) { break }
    $quality = [Math]::Max($MinQuality, $quality - 3)
  }
  [System.IO.File]::WriteAllBytes($Path, $bytes)
  return [pscustomobject]@{
    path      = $Path
    quality   = $quality
    adjusted  = ($quality -ne $StartQuality)
    budgetOk  = ($MaxBytes -le 0 -or $bytes.Length -le $MaxBytes)
    bytes     = [int]$bytes.Length
  }
}

function Open-Raw([string]$Name) {
  $path = Join-Path $script:RawDir $Name
  if (-not (Test-Path -LiteralPath $path)) { throw "Missing raw image: $path" }
  return [System.Drawing.Image]::FromFile($path)
}

function Get-RawInfo([string]$Name) {
  $path = Join-Path $script:RawDir $Name
  if (-not (Test-Path -LiteralPath $path)) { throw "Missing raw image: $path" }
  $img = [System.Drawing.Image]::FromFile($path)
  try {
    return [pscustomobject]@{
      name   = $Name
      width  = [int]$img.Width
      height = [int]$img.Height
      bytes  = [int](Get-Item -LiteralPath $path).Length
      format = $img.RawFormat.ToString()
      pixelFormat = $img.PixelFormat.ToString()
    }
  } finally {
    $img.Dispose()
  }
}

$plan = Get-Content -LiteralPath $script:PlanPath -Raw -Encoding UTF8 | ConvertFrom-Json
if (-not $plan.hero -or -not $plan.featured -or -not $plan.items) { throw 'asset-plan.json is missing hero, featured or items.' }
if ($plan.items.Count -ne 20) { throw "Expected 20 gallery items in asset-plan.json, found $($plan.items.Count)." }

$sw = [System.Diagnostics.Stopwatch]::StartNew()
$itemReports = New-Object System.Collections.ArrayList

Write-Output "=== Gallery full + thumbs (20 items) ==="
for ($i = 0; $i -lt $plan.items.Count; $i++) {
  $item = $plan.items[$i]
  $slug = $item.slug
  $rawPath = Join-Path $script:RawDir $item.raw
  if (-not (Test-Path -LiteralPath $rawPath)) { throw "Raw image for '$slug' is missing: $rawPath" }

  $src = Open-Raw $item.raw
  try {
    $rawW = [int]$src.Width
    $rawH = [int]$src.Height
    $fullSize = Get-FitLong -Width $rawW -Height $rawH -MaxLong 1600
    $fullBmp = Resize-Stepped -Source $src -TargetW $fullSize[0] -TargetH $fullSize[1]
  } finally {
    $src.Dispose()
  }

  $fullPath  = Join-Path $script:FullDir  ($slug + '.jpg')
  $thumbPath = Join-Path $script:ThumbDir ($slug + '.jpg')
  try {
    $fullSave = Save-JpegWithBudget -Bitmap $fullBmp -Path $fullPath -StartQuality 86 -MaxBytes $script:FullBudgetBytes -MinQuality 35

    $thumbSize = Get-FitLong -Width $fullBmp.Width -Height $fullBmp.Height -MaxLong 720
    $thumbBmp = Resize-Stepped -Source $fullBmp -TargetW $thumbSize[0] -TargetH $thumbSize[1]
    try {
      $thumbSave = Save-JpegWithBudget -Bitmap $thumbBmp -Path $thumbPath -StartQuality 80 -MaxBytes $script:ThumbBudgetBytes -MinQuality 35
      $thumbW = [int]$thumbBmp.Width
      $thumbH = [int]$thumbBmp.Height
    } finally {
      $thumbBmp.Dispose()
    }
  } finally {
    $fullBmp.Dispose()
  }

  $entry = [pscustomobject]@{
    slug      = $slug
    raw       = $item.raw
    rawWidth  = $rawW
    rawHeight = $rawH
    full = [pscustomobject]@{
      path   = "assets/images/full/$slug.jpg"
      width  = [int]$fullSize[0]
      height = [int]$fullSize[1]
      bytes  = $fullSave.bytes
      quality = $fullSave.quality
      adjusted = $fullSave.adjusted
      budgetOk = $fullSave.budgetOk
    }
    thumb = [pscustomobject]@{
      path   = "assets/images/thumbs/$slug.jpg"
      width  = $thumbW
      height = $thumbH
      bytes  = $thumbSave.bytes
      quality = $thumbSave.quality
      adjusted = $thumbSave.adjusted
      budgetOk = $thumbSave.budgetOk
    }
  }
  [void]$itemReports.Add($entry)

  $fullNote = if ($fullSave.adjusted) { " q$($fullSave.quality) (ADJUSTED from 86)" } else { " q$($fullSave.quality)" }
  $thumbNote = if ($thumbSave.adjusted) { " q$($thumbSave.quality) (ADJUSTED from 80)" } else { " q$($thumbSave.quality)" }
  Write-Output ("[{0,2}/20] {1,-24} full {2,4}x{3,-4} {4,5:N0} KB{5} | thumb {6,3}x{7,-3} {8,4:N0} KB{9}" -f `
    ($i + 1), $slug, $fullSize[0], $fullSize[1], ($fullSave.bytes / 1KB), $fullNote, $thumbW, $thumbH, ($thumbSave.bytes / 1KB), $thumbNote)
}

# ---- Hero, mobile hero and OG crop -------------------------------------------------
Write-Output ''
Write-Output '=== Hero / mobile / OG ==='
$heroPlan = $plan.hero
$heroSrc = Open-Raw $heroPlan.raw
try {
  $heroRawW = [int]$heroSrc.Width
  $heroRawH = [int]$heroSrc.Height
  $heroW = [int]$heroPlan.fullWidth
  $heroH = [Math]::Max(1, (Get-RoundedInt ($heroRawH * $heroW / $heroRawW)))
  $heroBmp = Resize-Stepped -Source $heroSrc -TargetW $heroW -TargetH $heroH
} finally {
  $heroSrc.Dispose()
}

try {
  $heroPath = Join-Path $script:ImagesDir 'hero.jpg'
  $heroSave = Save-JpegWithBudget -Bitmap $heroBmp -Path $heroPath -StartQuality 78 -MaxBytes 0 -MinQuality 35

  $mobileW = [int]$heroPlan.mobileWidth
  $mobileH = [Math]::Max(1, (Get-RoundedInt ($heroBmp.Height * $mobileW / $heroBmp.Width)))
  $mobileBmp = Resize-Stepped -Source $heroBmp -TargetW $mobileW -TargetH $mobileH
  try {
    $mobilePath = Join-Path $script:ImagesDir 'hero-mobile.jpg'
    $mobileSave = Save-JpegWithBudget -Bitmap $mobileBmp -Path $mobilePath -StartQuality 82 -MaxBytes 0 -MinQuality 35
    $mobileWActual = [int]$mobileBmp.Width
    $mobileHActual = [int]$mobileBmp.Height
  } finally {
    $mobileBmp.Dispose()
  }

  # OG 1200x630 = aspect 1.90476. The hero is 16:9, so scale-to-fill crops vertically only.
  # Use the centre of the hero composite as the source window (srcW x srcH), then draw to
  # 1200x630. This is a centre crop of the original hero framing (hero is a pure downscale).
  $ogW = 1200
  $ogH = 630
  $cropSrcW = [int]$heroBmp.Width
  $cropSrcH = [Math]::Min($heroBmp.Height, (Get-RoundedInt ($cropSrcW * $ogH / $ogW)))
  $cropSrcX = [int][Math]::Floor(($heroBmp.Width - $cropSrcW) / 2)
  $cropSrcY = [int][Math]::Floor(($heroBmp.Height - $cropSrcH) / 2)
  $ogBmp = Draw-ImageRegion -Source $heroBmp -SrcX $cropSrcX -SrcY $cropSrcY -SrcW $cropSrcW -SrcH $cropSrcH -DstW $ogW -DstH $ogH
  try {
    $ogPath = Join-Path $script:ImagesDir 'og.jpg'
    $ogSave = Save-JpegWithBudget -Bitmap $ogBmp -Path $ogPath -StartQuality 84 -MaxBytes 0 -MinQuality 35
  } finally {
    $ogBmp.Dispose()
  }
} finally {
  $heroBmp.Dispose()
}

$heroReport = [pscustomobject]@{
  source   = $heroPlan.raw
  rawWidth = $heroRawW
  rawHeight = $heroRawH
  hero = [pscustomobject]@{ path = 'assets/images/hero.jpg'; width = $heroW; height = $heroH; bytes = $heroSave.bytes; quality = $heroSave.quality; adjusted = $heroSave.adjusted }
  mobile = [pscustomobject]@{ path = 'assets/images/hero-mobile.jpg'; width = $mobileWActual; height = $mobileHActual; bytes = $mobileSave.bytes; quality = $mobileSave.quality; adjusted = $mobileSave.adjusted }
  og = [pscustomobject]@{ path = 'assets/images/og.jpg'; width = $ogW; height = $ogH; bytes = $ogSave.bytes; quality = $ogSave.quality; adjusted = $ogSave.adjusted; crop = [pscustomobject]@{ x = $cropSrcX; y = $cropSrcY; width = $cropSrcW; height = $cropSrcH; sourceWidth = $heroW; sourceHeight = $heroH } }
}
Write-Output ("hero        {0}x{1}  {2:N0} KB q{3}" -f $heroW, $heroH, ($heroSave.bytes / 1KB), $heroSave.quality)
Write-Output ("hero-mobile {0}x{1}  {2:N0} KB q{3}" -f $mobileWActual, $mobileHActual, ($mobileSave.bytes / 1KB), $mobileSave.quality)
Write-Output ("og          {0}x{1}  {2:N0} KB q{3}  (centre crop {4}x{5} at {6},{7} of {8}x{9})" -f $ogW, $ogH, ($ogSave.bytes / 1KB), $ogSave.quality, $cropSrcW, $cropSrcH, $cropSrcX, $cropSrcY, $heroW, $heroH)

# ---- Featured skin ----------------------------------------------------------------
Write-Output ''
Write-Output '=== Featured skin ==='
$featPlan = $plan.featured
$featSrc = Open-Raw $featPlan.raw
try {
  $featRawW = [int]$featSrc.Width
  $featRawH = [int]$featSrc.Height
  $featH = [Math]::Min(1500, $featRawH)
  $featW = [Math]::Max(1, (Get-RoundedInt ($featRawW * $featH / $featRawH)))
  $featBmp = Resize-Stepped -Source $featSrc -TargetW $featW -TargetH $featH
} finally {
  $featSrc.Dispose()
}
try {
  $featPath = Join-Path $script:ImagesDir 'featured-skin.jpg'
  $featSave = Save-JpegWithBudget -Bitmap $featBmp -Path $featPath -StartQuality 78 -MaxBytes 0 -MinQuality 35
} finally {
  $featBmp.Dispose()
}
$featuredReport = [pscustomobject]@{
  source   = $featPlan.raw
  rawWidth = $featRawW
  rawHeight = $featRawH
  path     = 'assets/images/featured-skin.jpg'
  width    = $featW
  height   = $featH
  bytes    = $featSave.bytes
  quality  = $featSave.quality
  adjusted = $featSave.adjusted
}
Write-Output ("featured    {0}x{1}  {2:N0} KB q{3}" -f $featW, $featH, ($featSave.bytes / 1KB), $featSave.quality)

# ---- Report ------------------------------------------------------------------------
$fullTotal = 0
$thumbTotal = 0
foreach ($r in $itemReports) { $fullTotal += $r.full.bytes; $thumbTotal += $r.thumb.bytes }

# Every raw in the raw dir that the plan does not consume (expected: official-base-bili.jpg).
$usedRaws = New-Object System.Collections.Generic.HashSet[string]
foreach ($it in $plan.items) { [void]$usedRaws.Add([string]$it.raw) }
[void]$usedRaws.Add([string]$plan.hero.raw)
[void]$usedRaws.Add([string]$plan.featured.raw)
$unused = @(Get-ChildItem -LiteralPath $script:RawDir -File | Where-Object { -not $usedRaws.Contains($_.Name) } | ForEach-Object { $_.Name } | Sort-Object)

$report = [pscustomobject]@{
  generator = 'research/process-images.ps1'
  generatedAt = (Get-Date).ToString('yyyy-MM-ddTHH:mm:sszzz')
  plan = 'research/asset-plan.json'
  rawCount = @(Get-ChildItem -LiteralPath $script:RawDir -File).Count
  usedRawCount = $usedRaws.Count
  unusedRaws = $unused
  outputCount = ($itemReports.Count * 2) + 4
  budgetBytes = [pscustomobject]@{ full = $script:FullBudgetBytes; thumb = $script:ThumbBudgetBytes }
  totals = [pscustomobject]@{
    fullBytes = $fullTotal
    thumbBytes = $thumbTotal
    fullPlusThumbBytes = ($fullTotal + $thumbTotal)
    heroBytes = $heroSave.bytes
    mobileBytes = $mobileSave.bytes
    ogBytes = $ogSave.bytes
    featuredBytes = $featSave.bytes
    allOutputBytes = ($fullTotal + $thumbTotal + $heroSave.bytes + $mobileSave.bytes + $ogSave.bytes + $featSave.bytes)
  }
  hero = $heroReport
  featured = $featuredReport
  items = $itemReports
}

$json = $report | ConvertTo-Json -Depth 8
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($script:ReportPath, $json + "`n", $utf8NoBom)
$sw.Stop()

Write-Output ''
Write-Output ("Raw images found: {0}; used by plan: {1}; unused: {2}" -f $report.rawCount, $report.usedRawCount, ($(if ($unused.Count) { $unused -join ', ' } else { 'none' })))
Write-Output ("Outputs written: {0} JPEG files (20 full + 20 thumbs + hero + hero-mobile + og + featured)" -f $report.outputCount)
Write-Output ("Total full:   {0:N2} MB ({1:N0} bytes)" -f ($fullTotal / 1MB), $fullTotal)
Write-Output ("Total thumbs: {0:N2} MB ({1:N0} bytes)" -f ($thumbTotal / 1MB), $thumbTotal)
Write-Output ("Full+thumbs:  {0:N2} MB ({1:N0} bytes), target < ~15 MB" -f (($fullTotal + $thumbTotal) / 1MB), ($fullTotal + $thumbTotal))
Write-Output ("All outputs:  {0:N2} MB ({1:N0} bytes)" -f ($report.totals.allOutputBytes / 1MB), $report.totals.allOutputBytes)
Write-Output ("Elapsed: {0:N1} s" -f $sw.Elapsed.TotalSeconds)
Write-Output ("Report: {0}" -f $script:ReportPath)
