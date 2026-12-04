# Renders each resume HTML in this folder to ../public/resumes/<name>.pdf using headless Microsoft Edge.
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$here = $PSScriptRoot
$out = Join-Path (Split-Path $here -Parent) "public\resumes"
New-Item -ItemType Directory -Force $out | Out-Null
foreach ($f in Get-ChildItem $here -Filter *.html) {
  $src = "file:///" + $f.FullName.Replace([char]92, [char]47)
  $pdf = Join-Path $out ($f.BaseName + ".pdf")
  Start-Process -FilePath $edge -Wait -WindowStyle Hidden -ArgumentList '--headless=new', '--disable-gpu', '--no-pdf-header-footer', "--user-data-dir=$env:TEMP\edge-pdf-profile", "--print-to-pdf=`"$pdf`"", "`"$src`""
  Write-Output "$($f.BaseName).pdf"
}
