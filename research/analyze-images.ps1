Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem 'D:\deepseek\flandre\assets\images\raw' -File | Sort-Object Name
foreach ($f in $files) {
  try {
    $src = [System.Drawing.Image]::FromFile($f.FullName)
    $w = 64; $h = [Math]::Max(1, [int](64 * $src.Height / $src.Width))
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
    $g.DrawImage($src, 0, 0, $w, $h)
    $g.Dispose()
    $sum = 0.0; $n = 0; $left = 0.0; $ln = 0; $right = 0.0; $rn = 0
    for ($y = 0; $y -lt $h; $y += 2) {
      for ($x = 0; $x -lt $w; $x += 2) {
        $p = $bmp.GetPixel($x, $y)
        $l = 0.2126 * $p.R + 0.7152 * $p.G + 0.0722 * $p.B
        $sum += $l; $n++
        if ($x -lt $w / 2) { $left += $l; $ln++ } else { $right += $l; $rn++ }
      }
    }
    $avg = $sum / $n; $lavg = $left / $ln; $ravg = $right / $rn
    Write-Output ("{0,-30} {1,5}x{2,-5} avg={3,5:N1} left={4,5:N1} right={5,5:N1} {6:N0}KB" -f $f.Name, $src.Width, $src.Height, $avg, $lavg, $ravg, ($f.Length / 1KB))
    $bmp.Dispose(); $src.Dispose()
  } catch {
    Write-Output ("{0,-30} ERROR: {1}" -f $f.Name, $_.Exception.Message)
  }
}
