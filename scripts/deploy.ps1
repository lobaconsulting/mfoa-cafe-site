# Déploiement Mfoa -> KVM 2 (mfoa.lobaconsulting.fr)
# Usage : .\scripts\deploy.ps1
# Prérequis : clé ~/.ssh/mfoa_deploy autorisée sur le serveur, DNS mfoa -> 187.7.25.60.

$ErrorActionPreference = 'Stop'

$repo    = Split-Path -Parent $PSScriptRoot
$hostIp  = '187.7.25.60'
$key     = Join-Path $env:USERPROFILE '.ssh\mfoa_deploy'
$remote  = '/docker/mfoa-cafe-site'
$stamp   = Get-Date -Format 'yyyyMMdd-HHmmss'
$tempDir = if (Test-Path 'E:\LOBA-workspace\tmp') { 'E:\LOBA-workspace\tmp' } else { $env:TEMP }
$archive = Join-Path $tempDir "mfoa-dist-$stamp.tgz"

if (-not (Test-Path $key)) { throw "Clé SSH introuvable : $key" }

Push-Location $repo
try {
  # Cache npm et sorties de build hors de C: quand E: existe (règle disque).
  if (Test-Path 'E:\LOBA-workspace') { $env:npm_config_cache = 'E:\LOBA-workspace\.npm-cache' }

  Write-Host '1/4  Build Vite' -ForegroundColor Cyan
  if (-not (Test-Path 'node_modules')) { npm ci | Out-Host }
  npm run build | Out-Host

  Write-Host '2/4  Archive du dist' -ForegroundColor Cyan
  if (Test-Path $archive) { Remove-Item $archive }
  tar -czf $archive -C (Join-Path $repo 'dist') .

  Write-Host '3/4  Envoi vers le KVM 2' -ForegroundColor Cyan
  scp -o BatchMode=yes -i $key $archive "root@${hostIp}:/tmp/mfoa-dist.tgz"
  scp -o BatchMode=yes -i $key (Join-Path $repo 'deploy\docker-compose.yml') "root@${hostIp}:${remote}/docker-compose.yml"
  ssh -o BatchMode=yes -i $key "root@$hostIp" "set -e; mkdir -p $remote/html; rm -rf $remote/html/*; tar -xzf /tmp/mfoa-dist.tgz -C $remote/html; rm -f /tmp/mfoa-dist.tgz; docker compose -f $remote/docker-compose.yml up -d"

  Write-Host '4/4  Vérification HTTPS' -ForegroundColor Cyan
  $code = curl.exe -sS -o NUL -w "%{http_code}" https://mfoa.lobaconsulting.fr/ --resolve "mfoa.lobaconsulting.fr:443:$hostIp" --max-time 30
  if ($code -ne '200') { throw "Réponse HTTP inattendue : $code" }
  Write-Host "OK - https://mfoa.lobaconsulting.fr/ répond $code" -ForegroundColor Green
}
finally {
  Pop-Location
  if (Test-Path $archive) { Remove-Item $archive -ErrorAction SilentlyContinue }
}
