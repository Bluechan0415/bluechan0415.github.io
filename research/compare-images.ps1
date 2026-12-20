Add-Type -AssemblyName System.Drawing
function Load-Thumb([string]$path, [int]$w = 48) {
  $src = [System.Drawing.Image]::FromFile($path)
  $h = [Math]::Max(1, [int]($w * $src.Height / $src.Width))
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
  $g.DrawImage($src, 0, 0, $w, $h)
  $g.Dispose(); $src.Dispose()
  return $bmp
}
function Diff([string]$a, [string]$b) {
  try {
    $ta = Load-Thumb $a 48
    $tb = Load-Thumb $b 48
    $w = [Math]::Min($ta.Width, $tb.Width); $h = [Math]::Min($ta.Height, $tb.Height)
    $sum = 0.0; $n = 0
    for ($y = 0; $y -lt $h; $y += 3) {
      for ($x = 0; $x -lt $w; $x += 3) {
        $pa = $ta.GetPixel($x, $y); $pb = $tb.GetPixel($x, $y)
        $sum += [Math]::Abs($pa.R - $pb.R) + [Math]::Abs($pa.G - $pb.G) + [Math]::Abs($pa.B - $pb.B)
        $n += 3
      }
    }
    $ta.Dispose(); $tb.Dispose()
    return [Math]::Round($sum / $n, 1)
  } catch { return -1 }
}
$base = 'D:\deepseek\flandre\assets\images\raw'
$pairs = @(
  @('official-base-hi.jpg','official-base-bili.jpg'),
  @('official-skin-bili.jpg','official-skin-1.jpg'),
  @('official-skin-bili.jpg','official-skin-2.jpg'),
  @('official-skin-1.jpg','official-skin-2.jpg'),
  @('official-keyvisual.jpg','official-rigging.jpg'),
  @('official-keyvisual.jpg','official-debut-square.jpg'),
  @('official-rigging.jpg','official-debut-square.jpg'),
  @('official-base-hi.jpg','official-skin-bili.jpg'),
  @('fan-zzo.jpg','fan-shishiria.png'),
  @('fan-yu_hydra.jpg','fan-uguhei.jpg')
)
foreach ($p in $pairs) {
  $d = Diff (Join-Path $base $p[0]) (Join-Path $base $p[1])
  Write-Output ("{0} vs {1}: avg diff {2}" -f $p[0], $p[1], $d)
}
