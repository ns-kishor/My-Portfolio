$ErrorActionPreference = "Stop"

$destDir = Join-Path (Get-Location) "dest"
$zipPath = Join-Path $destDir "NS-Kishor-Portfolio-Production.zip"

if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
    Write-Host "Removed existing zip file."
}

$items = Get-ChildItem -Path $destDir | Where-Object { 
    $_.Name -notlike "*.zip" -and 
    $_.Name -notlike "*.bak" -and 
    $_.Name -ne "temp_restore" -and 
    $_.Name -ne "clean_ref" 
}

Write-Host "Packaging items into $zipPath..."
Compress-Archive -Path $items.FullName -DestinationPath $zipPath -CompressionLevel Optimal

$zipInfo = Get-Item $zipPath
$sizeMb = [math]::Round($zipInfo.Length / 1MB, 2)
Write-Host "Success! Generated: $zipPath ($sizeMb MB)"
