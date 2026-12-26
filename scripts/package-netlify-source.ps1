$Root = Split-Path -Parent $PSScriptRoot
$OutDir = Join-Path $Root "dist"
$Stage = Join-Path $OutDir "netlify-upload"
$Zip = Join-Path $OutDir "CSAI-Netlify-deploy.zip"

if (Test-Path $Stage) { Remove-Item $Stage -Recurse -Force }
New-Item -ItemType Directory -Force -Path $Stage | Out-Null

$exclude = @("node_modules", ".next", ".git", "dist")
Get-ChildItem -Path $Root -Force | Where-Object {
  $exclude -notcontains $_.Name
} | ForEach-Object {
  Copy-Item $_.FullName -Destination (Join-Path $Stage $_.Name) -Recurse -Force -ErrorAction SilentlyContinue
}

if (Test-Path (Join-Path $Stage ".env.local")) { Remove-Item (Join-Path $Stage ".env.local") -Force }
if (Test-Path (Join-Path $Stage "data\store.json")) { Remove-Item (Join-Path $Stage "data\store.json") -Force }

if (Test-Path $Zip) { Remove-Item $Zip -Force }
Compress-Archive -Path (Join-Path $Stage "*") -DestinationPath $Zip -Force
Remove-Item $Stage -Recurse -Force

Write-Host "已建立: $Zip"
Write-Host "請解壓後閱讀 NETLIFY-本機部署.md，執行 deploy-netlify.bat"