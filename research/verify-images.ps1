#requires -Version 5.1
<#
.SYNOPSIS
  Independently verifies every production image with System.Drawing.

.DESCRIPTION
  Re-opens every output JPEG from disk (Image.FromFile + full Bitmap decode + pixel
  probe), records its real dimensions / format / byte size, and compares them with
  data/gallery.json and research/processed-images.json. It also checks:
    * JPEG magic bytes (FF D8 ... FF D9)
    * 24-bit RGB pixel format (sRGB-encoded, flat JPEG)
    * size budgets: full <= 900 KB, thumb <= 250 KB (decimal KB)
    * longest side limits: full <= 1600, thumb <= 720, hero width 2000,
      hero-mobile width 1200, og 1200x630, featured <= 1500 tall
    * no upscaling and aspect preservation against the raw sources
    * content match: 24x24 mean-absolute-difference signature of each output vs
      its raw source (catches swapped, cropped, mis-oriented or mis-colored files)
  Writes research/verification-images.json and exits non-zero on any failure.
#>
[CmdletBinding()]
param(
  [string]$ProjectRoot = ''
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$ScriptDir = $PSScriptRoot
if (-not $ScriptDir) { $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path }
if (-not $ProjectRoot) { $ProjectRoot = Split-Path -Parent $ScriptDir }

$script:Root = $ProjectRoot
$script:ImagesDir = Join-Path $ProjectRoot 'assets\images'
$script:RawDir = Join-Path $ProjectRoot 'assets\images\raw'
$script:FullDir = Join-Path $ProjectRoot 'assets\images\full'
$script:ThumbDir = Join-Path $ProjectRoot 'assets\images\thumbs'
$script:GalleryPath = Join-Path $ProjectRoot 'data\gallery.json'
$script:ProcessedPath = Join-Path $ScriptDir 'processed-images.json'
$script:ReportPath = Join-Path $ScriptDir 'verification-images.json'
$script:Cream = [System.Drawing.Color]::FromArgb(255, 0xF5, 240, 230)
$script:FullBudget = 900000
$script:ThumbBudget = 250000
$script:ContentThreshold = 15.0
$script:JpegGuid = [System.Drawing.Imaging.ImageFormat]::Jpeg.Guid

$issues = New-Object System.Collections.ArrayList
function Add-Issue([string]$Message) {
  [void]$issues.Add($Message)
  Write-Output ("  FAIL: " + $Message)
}

function Resolve-ProjectPath([string]$Relative) {
  return Join-Path $script:Root ($Relative -replace '/', '\')
}

function Get-Signature {
  param(
    [string]$Path,
    [int]$Size = 24,
    [int]$SrcX = -1, [int]$SrcY = -1, [int]$SrcW = 0, [int]$SrcH = 0
  )
  $img = [System.Drawing.Image]::FromFile($Path)
  try {
    if ($SrcX -lt 0) { $SrcX = 0; $SrcY = 0; $SrcW = $img.Width; $SrcH = $img.Height }
    $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $attr = New-Object System.Drawing.Imaging.ImageAttributes
    try {
      $g.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceOver
      $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.Clear($script:Cream)
      $attr.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
      $dest = New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)
      $g.DrawImage($img, $dest, $SrcX, $SrcY, $SrcW, $SrcH, [System.Drawing.GraphicsUnit]::Pixel, $attr)
    } finally {
      $attr.Dispose(); $g.Dispose()
    }
    $vals = New-Object 'System.Collections.Generic.List[int]'
    for ($y = 0; $y -lt $Size; $y++) {
      for ($x = 0; $x -lt $Size; $x++) {
        $p = $bmp.GetPixel($x, $y)
        $vals.Add([int]$p.R); $vals.Add([int]$p.G); $vals.Add([int]$p.B)
      }
    }
    $bmp.Dispose()
    return ,$vals.ToArray()
  } finally {
    $img.Dispose()
  }
}

function Compare-Signature([int[]]$A, [int[]]$B) {
  if ($A.Length -ne $B.Length) { return [double]::NaN }
  $sum = 0.0
  for ($i = 0; $i -lt $A.Length; $i++) { $sum += [Math]::Abs($A[$i] - $B[$i]) }
  return [Math]::Round($sum / $A.Length, 2)
}

if (-not (Test-Path -LiteralPath $script:GalleryPath)) { throw "Missing $($script:GalleryPath)" }
if (-not (Test-Path -LiteralPath $script:ProcessedPath)) { throw "Missing $($script:ProcessedPath)" }
$manifest = Get-Content -LiteralPath $script:GalleryPath -Raw -Encoding UTF8 | ConvertFrom-Json
$processed = Get-Content -LiteralPath $script:ProcessedPath -Raw -Encoding UTF8 | ConvertFrom-Json
$procItems = @{}
foreach ($p in $processed.items) { $procItems[[string]$p.slug] = $p }

# Build the list of every expected output image.
$expected = New-Object System.Collections.ArrayList
[void]$expected.Add([pscustomobject]@{
  role = 'hero'; slug = 'hero'; path = $manifest.hero.src
  expW = [int]$manifest.hero.width; expH = [int]$manifest.hero.height
  maxBytes = 0; maxLong = 0; exactW = 2000; exactH = 0; raw = [string]$processed.hero.source; rawW = [int]$processed.hero.rawWidth; rawH = [int]$processed.hero.rawHeight
  isGallery = $false
})
[void]$expected.Add([pscustomobject]@{
  role = 'hero-mobile'; slug = 'hero-mobile'; path = $manifest.hero.mobileSrc
  expW = [int]$manifest.hero.mobileWidth; expH = [int]$manifest.hero.mobileHeight
  maxBytes = 0; maxLong = 0; exactW = 1200; exactH = 0; raw = [string]$processed.hero.source; rawW = [int]$processed.hero.rawWidth; rawH = [int]$processed.hero.rawHeight
  isGallery = $false
})
[void]$expected.Add([pscustomobject]@{
  role = 'og'; slug = 'og'; path = $manifest.hero.ogSrc
  expW = [int]$manifest.hero.ogWidth; expH = [int]$manifest.hero.ogHeight
  maxBytes = 0; maxLong = 0; exactW = 1200; exactH = 630; raw = [string]$processed.hero.source; rawW = [int]$processed.hero.rawWidth; rawH = [int]$processed.hero.rawHeight
  isGallery = $false
})
[void]$expected.Add([pscustomobject]@{
  role = 'featured'; slug = 'featured-skin'; path = $manifest.featured.src
  expW = [int]$manifest.featured.width; expH = [int]$manifest.featured.height
  maxBytes = 0; maxLong = 0; exactW = 0; exactH = 0; maxHeight = 1500; raw = [string]$processed.featured.source; rawW = [int]$processed.featured.rawWidth; rawH = [int]$processed.featured.rawHeight
  isGallery = $false
})
foreach ($item in $manifest.items) {
  $slug = [string]$item.slug
  $proc = $procItems[$slug]
  if (-not $proc) { Add-Issue "No processed record for item $slug"; continue }
  [void]$expected.Add([pscustomobject]@{
    role = 'full'; slug = $slug; path = $item.full
    expW = [int]$item.width; expH = [int]$item.height
    maxBytes = $script:FullBudget; maxLong = 1600; exactW = 0; exactH = 0
    raw = [string]$proc.raw; rawW = [int]$proc.rawWidth; rawH = [int]$proc.rawHeight
    isGallery = $true
  })
  [void]$expected.Add([pscustomobject]@{
    role = 'thumb'; slug = $slug; path = $item.thumb
    expW = [int]$proc.thumb.width; expH = [int]$proc.thumb.height
    maxBytes = $script:ThumbBudget; maxLong = 720; exactW = 0; exactH = 0
    raw = [string]$proc.raw; rawW = [int]$proc.rawWidth; rawH = [int]$proc.rawHeight
    isGallery = $true
  })
}

$results = New-Object System.Collections.ArrayList
$fullBytes = 0
$thumbBytes = 0
$allBytes = 0
$sigCache = @{}

Write-Output "=== Image verification (System.Drawing) ==="
foreach ($e in $expected) {
  $absPath = Resolve-ProjectPath $e.path
  $rec = [ordered]@{
    role = $e.role; slug = $e.slug; path = $e.path
    exists = $false; opens = $false; decoded = $false; jpegMagic = $false
    width = $null; height = $null; expectedWidth = $e.expW; expectedHeight = $e.expH
    dimensionsMatch = $false; format = ''; pixelFormat = ''; isJpeg = $false; is24bppRgb = $false
    bytes = 0; budgetBytes = $e.maxBytes; budgetOk = $true
    maxLongLimit = $e.maxLong; longestLimitOk = $true; heightLimitOk = $true; exactWidthOk = $true; exactHeightOk = $true
    rawWidth = $e.rawW; rawHeight = $e.rawH; raw = $e.raw
    noUpscaleOk = $true; aspectDiff = $null; aspectOk = $true
    contentMeanDiff = $null; contentOk = $true
  }

  if (-not (Test-Path -LiteralPath $absPath)) {
    Add-Issue "$($e.role) $($e.slug): missing file $($e.path)"
    [void]$results.Add([pscustomobject]$rec)
    continue
  }
  $rec.exists = $true
  $fi = Get-Item -LiteralPath $absPath
  $rec.bytes = [int]$fi.Length
  $allBytes += $rec.bytes

  # Raw magic-byte check.
  $raw = [System.IO.File]::ReadAllBytes($absPath)
  $rec.jpegMagic = ($raw.Length -gt 4 -and $raw[0] -eq 0xFF -and $raw[1] -eq 0xD8 -and $raw[$raw.Length - 2] -eq 0xFF -and $raw[$raw.Length - 1] -eq 0xD9)
  if (-not $rec.jpegMagic) { Add-Issue "$($e.role) $($e.slug): not a complete JPEG (bad magic/EOI) $($e.path)" }

  try {
    $img = [System.Drawing.Image]::FromFile($absPath)
    try {
      $rec.opens = $true
      $w = [int]$img.Width; $h = [int]$img.Height
      $rec.width = $w; $rec.height = $h
      $rec.format = $img.RawFormat.ToString()
      $rec.pixelFormat = $img.PixelFormat.ToString()
      $rec.isJpeg = ($img.RawFormat.Guid -eq $script:JpegGuid)
      $rec.is24bppRgb = ($img.PixelFormat -eq [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
      # Force a full decode and probe pixels at the corners and centre.
      $decode = New-Object System.Drawing.Bitmap($img)
      try {
        $probes = @(
          @(0, 0), @(($w - 1), 0), @(0, ($h - 1)), @(($w - 1), ($h - 1)),
          @([int]($w / 2), [int]($h / 2))
        )
        foreach ($pt in $probes) {
          $px = $decode.GetPixel($pt[0], $pt[1])
          if ($px.A -ne 255) { throw "non-opaque pixel at $($pt[0]),$($pt[1])" }
        }
        $rec.decoded = $true
      } finally {
        $decode.Dispose()
      }
    } finally {
      $img.Dispose()
    }
  } catch {
    Add-Issue "$($e.role) $($e.slug): failed to open/decode $($e.path): $($_.Exception.Message)"
  }

  if ($rec.opens -and $rec.decoded) {
    $rec.dimensionsMatch = ($rec.width -eq $e.expW -and $rec.height -eq $e.expH)
    if (-not $rec.dimensionsMatch) { Add-Issue "$($e.role) $($e.slug): actual $($rec.width)x$($rec.height) != expected $($e.expW)x$($e.expH)" }
    if (-not $rec.isJpeg) { Add-Issue "$($e.role) $($e.slug): RawFormat is not JPEG ($($rec.format))" }
    if (-not $rec.is24bppRgb) { Add-Issue "$($e.role) $($e.slug): pixel format $($rec.pixelFormat) is not 24bpp RGB" }

    if ($e.maxBytes -gt 0) {
      $rec.budgetOk = ($rec.bytes -le $e.maxBytes)
      if (-not $rec.budgetOk) { Add-Issue "$($e.role) $($e.slug): $($rec.bytes) bytes exceeds budget $($e.maxBytes)" }
    }
    if ($e.maxLong -gt 0) {
      $longest = [Math]::Max($rec.width, $rec.height)
      $rec.longestLimitOk = ($longest -le $e.maxLong)
      if (-not $rec.longestLimitOk) { Add-Issue "$($e.role) $($e.slug): longest side $longest exceeds $($e.maxLong)" }
    }
    if ($e.exactW -gt 0) {
      $rec.exactWidthOk = ($rec.width -eq $e.exactW)
      if (-not $rec.exactWidthOk) { Add-Issue "$($e.role) $($e.slug): width $($rec.width) != required $($e.exactW)" }
    }
    if ($e.exactH -gt 0) {
      $rec.exactHeightOk = ($rec.height -eq $e.exactH)
      if (-not $rec.exactHeightOk) { Add-Issue "$($e.role) $($e.slug): height $($rec.height) != required $($e.exactH)" }
    }
    if ($e.PSObject.Properties.Name -contains 'maxHeight' -and $e.maxHeight -gt 0) {
      $rec.heightLimitOk = ($rec.height -le $e.maxHeight)
      if (-not $rec.heightLimitOk) { Add-Issue "$($e.role) $($e.slug): height $($rec.height) exceeds $($e.maxHeight)" }
    }

    # No-upscale and aspect checks against raw dimensions.
    if ($e.role -eq 'full') {
      $rawLong = [Math]::Max($e.rawW, $e.rawH)
      $outLong = [Math]::Max($rec.width, $rec.height)
      if ($outLong -gt $rawLong) { $rec.noUpscaleOk = $false; Add-Issue "$($e.role) $($e.slug): upscaled from raw ($rawLong -> $outLong)" }
      if ($rawLong -le 1600 -and ($rec.width -ne $e.rawW -or $rec.height -ne $e.rawH)) {
        $rec.noUpscaleOk = $false; Add-Issue "$($e.role) $($e.slug): raw is $($e.rawW)x$($e.rawH) (<=1600) but output is $($rec.width)x$($rec.height)"
      }
    }
    if ($e.role -eq 'thumb') {
      $outLong = [Math]::Max($rec.width, $rec.height)
      if ($outLong -gt [Math]::Min(720, [Math]::Max($e.rawW, $e.rawH))) { $rec.noUpscaleOk = $false; Add-Issue "$($e.role) $($e.slug): thumb upscaled beyond raw/720" }
    }
    # OG is a deliberate centre crop to 1200x630, so its aspect is not expected to equal
    # the raw aspect; every other output is an aspect-preserving resize/contain.
    if ($e.rawW -gt 0 -and $e.rawH -gt 0 -and $e.role -ne 'og') {
      $aspectRaw = $e.rawW / $e.rawH
      $aspectOut = $rec.width / $rec.height
      $diff = [Math]::Round([Math]::Abs($aspectOut - $aspectRaw), 5)
      $rec.aspectDiff = $diff
      $rec.aspectOk = ($diff -le 0.005)
      if (-not $rec.aspectOk) { Add-Issue "$($e.role) $($e.slug): aspect ratio drifted from raw (diff $diff): raw $($e.rawW)x$($e.rawH), out $($rec.width)x$($rec.height)" }
    } elseif ($e.role -eq 'og') {
      $rec.aspectOk = ($rec.width -eq 1200 -and $rec.height -eq 630)
      if (-not $rec.aspectOk) { Add-Issue "og: expected 1200x630 crop, got $($rec.width)x$($rec.height)" }
    }

    # Content signature check (24x24 RGB, composited on cream) against the raw source.
    $rawPath = Join-Path $script:RawDir $e.raw
    if (Test-Path -LiteralPath $rawPath) {
      if (-not $sigCache.ContainsKey($rawPath)) { $sigCache[$rawPath] = Get-Signature -Path $rawPath }
      $rawSig = $sigCache[$rawPath]
      if ($e.role -eq 'og') {
        $crop = $processed.hero.og.crop
        $scaleX = $e.rawW / [double]$crop.sourceWidth
        $scaleY = $e.rawH / [double]$crop.sourceHeight
        $sx = [int][Math]::Floor($crop.x * $scaleX)
        $sy = [int][Math]::Floor($crop.y * $scaleY)
        $sw = [int][Math]::Round($crop.width * $scaleX)
        $sh = [int][Math]::Round($crop.height * $scaleY)
        $rawSig = Get-Signature -Path $rawPath -SrcX $sx -SrcY $sy -SrcW $sw -SrcH $sh
      }
      $outSig = Get-Signature -Path $absPath
      $md = Compare-Signature -A $outSig -B $rawSig
      $rec.contentMeanDiff = $md
      $rec.contentOk = ($md -le $script:ContentThreshold)
      if (-not $rec.contentOk) { Add-Issue "$($e.role) $($e.slug): content differs from raw source (mean abs diff $md > $($script:ContentThreshold))" }
    } else {
      Add-Issue "$($e.role) $($e.slug): raw source missing for content check: $($e.raw)"
    }
  }

  if ($e.role -eq 'full') { $fullBytes += $rec.bytes }
  if ($e.role -eq 'thumb') { $thumbBytes += $rec.bytes }
  [void]$results.Add([pscustomobject]$rec)

  $diffText = if ($null -ne $rec.contentMeanDiff) { (' diff={0,5:N2}' -f $rec.contentMeanDiff) } else { ' diff=  n/a' }
  Write-Output ("{0,-11} {1,-24} {2,4}x{3,-4} {4,6:N1} KB  open={5} dims={6} jpeg={7} rgb24={8}{9}" -f `
    $e.role, $e.slug, $rec.width, $rec.height, ($rec.bytes / 1KB), $rec.opens, $rec.dimensionsMatch, $rec.isJpeg, $rec.is24bppRgb, $diffText)
}

# ---- Orphan / missing file checks for full/ and thumbs/ ----------------------------
$expectedFull = @($manifest.items | ForEach-Object { [string]$_.slug })
$actualFull = @(Get-ChildItem -LiteralPath $script:FullDir -File | ForEach-Object { $_.BaseName } | Sort-Object)
$actualThumb = @(Get-ChildItem -LiteralPath $script:ThumbDir -File | ForEach-Object { $_.BaseName } | Sort-Object)
$sortedExpected = @($expectedFull | Sort-Object)
$orphanFull = @($actualFull | Where-Object { $sortedExpected -notcontains $_ })
$orphanThumb = @($actualThumb | Where-Object { $sortedExpected -notcontains $_ })
$missingFull = @($sortedExpected | Where-Object { $actualFull -notcontains $_ })
$missingThumb = @($sortedExpected | Where-Object { $actualThumb -notcontains $_ })
foreach ($o in $orphanFull) { Add-Issue "Orphan file in full/: $o.jpg" }
foreach ($o in $orphanThumb) { Add-Issue "Orphan file in thumbs/: $o.jpg" }
foreach ($m in $missingFull) { Add-Issue "Missing full image: $m.jpg" }
foreach ($m in $missingThumb) { Add-Issue "Missing thumb image: $m.jpg" }

$fullDims = @($results | Where-Object { $_.role -eq 'full' -and $_.width })
$thumbDims = @($results | Where-Object { $_.role -eq 'thumb' -and $_.width })
$contentDiffs = @($results | Where-Object { $null -ne $_.contentMeanDiff } | ForEach-Object { [double]$_.contentMeanDiff })
$maxContent = if ($contentDiffs.Count) { ($contentDiffs | Measure-Object -Maximum).Maximum } else { $null }
$avgContent = if ($contentDiffs.Count) { [Math]::Round(($contentDiffs | Measure-Object -Average).Average, 2) } else { $null }

$summary = [ordered]@{
  generator = 'research/verify-images.ps1'
  generatedAt = (Get-Date).ToString('yyyy-MM-ddTHH:mm:sszzz')
  passed = ($issues.Count -eq 0)
  issueCount = $issues.Count
  issues = @($issues)
  counts = [ordered]@{
    filesChecked = $results.Count
    full = @($results | Where-Object { $_.role -eq 'full' }).Count
    thumbs = @($results | Where-Object { $_.role -eq 'thumb' }).Count
    hero = @($results | Where-Object { $_.role -eq 'hero' }).Count
    heroMobile = @($results | Where-Object { $_.role -eq 'hero-mobile' }).Count
    og = @($results | Where-Object { $_.role -eq 'og' }).Count
    featured = @($results | Where-Object { $_.role -eq 'featured' }).Count
    openedAndDecoded = @($results | Where-Object { $_.opens -and $_.decoded }).Count
    fullDims = $fullDims.Count
    thumbDims = $thumbDims.Count
  }
  budgets = [ordered]@{ fullBytes = $script:FullBudget; thumbBytes = $script:ThumbBudget }
  totals = [ordered]@{
    fullBytes = $fullBytes
    thumbBytes = $thumbBytes
    fullPlusThumbBytes = ($fullBytes + $thumbBytes)
    allOutputBytes = $allBytes
    fullMB = [Math]::Round($fullBytes / 1MB, 2)
    thumbMB = [Math]::Round($thumbBytes / 1MB, 2)
    fullPlusThumbMB = [Math]::Round(($fullBytes + $thumbBytes) / 1MB, 2)
    allOutputMB = [Math]::Round($allBytes / 1MB, 2)
  }
  limits = [ordered]@{
    fullMaxLongest = ($fullDims | ForEach-Object { [Math]::Max($_.width, $_.height) } | Measure-Object -Maximum).Maximum
    thumbMaxLongest = ($thumbDims | ForEach-Object { [Math]::Max($_.width, $_.height) } | Measure-Object -Maximum).Maximum
    hero = @($results | Where-Object { $_.role -eq 'hero' } | ForEach-Object { "$($_.width)x$($_.height)" })
    heroMobile = @($results | Where-Object { $_.role -eq 'hero-mobile' } | ForEach-Object { "$($_.width)x$($_.height)" })
    og = @($results | Where-Object { $_.role -eq 'og' } | ForEach-Object { "$($_.width)x$($_.height)" })
    featured = @($results | Where-Object { $_.role -eq 'featured' } | ForEach-Object { "$($_.width)x$($_.height)" })
    noUpscaleViolations = @($results | Where-Object { -not $_.noUpscaleOk }).Count
    aspectViolations = @($results | Where-Object { -not $_.aspectOk }).Count
  }
  contentChecks = [ordered]@{
    method = '24x24 RGB mean absolute difference vs raw source (alpha flattened on #f5f0e6)'
    threshold = $script:ContentThreshold
    checked = $contentDiffs.Count
    maxMeanDiff = $maxContent
    avgMeanDiff = $avgContent
    failures = @($results | Where-Object { -not $_.contentOk }).Count
  }
  orphanFiles = [ordered]@{ full = @($orphanFull | ForEach-Object { "$_.jpg" }); thumbs = @($orphanThumb | ForEach-Object { "$_.jpg" }) }
  missingFiles = [ordered]@{ full = @($missingFull | ForEach-Object { "$_.jpg" }); thumbs = @($missingThumb | ForEach-Object { "$_.jpg" }) }
  images = @($results)
}

$json = $summary | ConvertTo-Json -Depth 8
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($script:ReportPath, $json + "`n", $utf8NoBom)

Write-Output ''
Write-Output ("Files opened + fully decoded: {0}/{1}" -f $summary.counts.openedAndDecoded, $summary.counts.filesChecked)
$fullExamples = @($fullDims | ForEach-Object { "$($_.width)x$($_.height)" } | Select-Object -First 3) -join ', '
$thumbExamples = @($thumbDims | ForEach-Object { "$($_.width)x$($_.height)" } | Select-Object -First 3) -join ', '
Write-Output ("Dimensions: full {0} ({1} files, max longest {2}), thumbs {3} ({4} files, max longest {5})" -f `
  $fullExamples, $fullDims.Count, $summary.limits.fullMaxLongest, $thumbExamples, $thumbDims.Count, $summary.limits.thumbMaxLongest)
Write-Output ("Totals: full {0:N2} MB, thumbs {1:N2} MB, full+thumbs {2:N2} MB, all outputs {3:N2} MB" -f $summary.totals.fullMB, $summary.totals.thumbMB, $summary.totals.fullPlusThumbMB, $summary.totals.allOutputMB)
Write-Output ("Content match vs raw: max mean diff {0}, avg {1}, failures {2} (threshold {3})" -f $summary.contentChecks.maxMeanDiff, $summary.contentChecks.avgMeanDiff, $summary.contentChecks.failures, $script:ContentThreshold)
Write-Output ("Issues: {0}" -f $issues.Count)
Write-Output ("Report: {0}" -f $script:ReportPath)

if ($issues.Count -gt 0) {
  Write-Output 'RESULT: FAIL'
  exit 1
}
Write-Output 'RESULT: PASS'
exit 0
