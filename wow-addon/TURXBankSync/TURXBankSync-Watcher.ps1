# TURX Bank Sync - Tek Seferlik Senkronizasyon Scripti
# Windows Gorev Zamanlayici tarafindan saatlik calistirilir, degisiklik varsa gonderir ve hemen kapanir.
# Desteklenen dosyalar: TURXBankSync.lua (stok + log + ilk 3 katki) ve Syndicator.lua / Baganator.lua (stok + altin).

param(
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ConfigDir = Join-Path $env:LOCALAPPDATA 'TURXBankSync'
$ConfigPath = Join-Path $ConfigDir 'config.json'
$LogPath = Join-Path $ConfigDir 'sync.log'
$StatePath = Join-Path $ConfigDir 'last-hashes.json'

function Write-Log([string]$msg) {
  $ts = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
  $line = "[$ts] $msg"
  Add-Content -Path $LogPath -Value $line -Encoding UTF8
  if ((Get-Item $LogPath -ErrorAction SilentlyContinue).Length -gt 262144) {
    $tail = Get-Content $LogPath -Tail 200
    Set-Content -Path $LogPath -Value $tail -Encoding UTF8
  }
}

if (-not (Test-Path $ConfigPath)) {
  Write-Log "Config bulunamadi: $ConfigPath"
  exit 0
}

$Config = Get-Content -Path $ConfigPath -Raw -Encoding UTF8 | ConvertFrom-Json
$ApiUrl = [string]$Config.apiUrl
$SyncToken = [string]$Config.syncToken
$WatchRoots = @($Config.watchRoots | Where-Object { $_ -and (Test-Path $_) })

if (-not $ApiUrl -or -not $SyncToken) {
  Write-Log "apiUrl veya syncToken eksik."
  exit 1
}

$LastHashes = @{}
if (-not $Force -and (Test-Path $StatePath)) {
  try {
    $parsedState = Get-Content -Path $StatePath -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($parsedState) {
      foreach ($prop in $parsedState.PSObject.Properties) {
        $LastHashes[$prop.Name] = [string]$prop.Value
      }
    }
  } catch {}
}

function Extract-GuildsLuaBlock([string]$raw) {
  $m = [regex]::Match($raw, '(?:\["Guilds"\]|Guilds)\s*=\s*\{')
  if (-not $m.Success) { return $null }

  $startBrace = $raw.IndexOf('{', $m.Index)
  if ($startBrace -lt 0) { return $null }

  $depth = 0
  $inString = ''
  $escaped = $false
  $len = $raw.Length

  for ($i = $startBrace; $i -lt $len; $i++) {
    $ch = $raw[$i]
    if ($inString -ne '') {
      if ($escaped) {
        $escaped = $false
      } elseif ($ch -eq '\') {
        $escaped = $true
      } elseif ($ch -eq $inString) {
        $inString = ''
      }
      continue
    }

    if ($ch -eq '"' -or $ch -eq "'") {
      $inString = [string]$ch
      continue
    }

    if ($ch -eq '-' -and ($i + 1) -lt $len -and $raw[$i + 1] -eq '-') {
      $nl = $raw.IndexOf([char]10, $i + 2)
      if ($nl -lt 0) { break }
      $i = $nl
      continue
    }

    if ($ch -eq '{') {
      $depth++
    } elseif ($ch -eq '}') {
      $depth--
      if ($depth -eq 0) {
        return $raw.Substring($startBrace, ($i - $startBrace) + 1)
      }
    }
  }
  return $null
}

function Select-BestSavedVarFile {
  $turxFiles = @()
  $bagFiles = @()
  foreach ($root in $WatchRoots) {
    $wtf = Join-Path $root 'WTF\Account'
    if (Test-Path $wtf) {
      $foundTurx = Get-ChildItem -Path $wtf -Filter 'TURXBankSync.lua' -Recurse -File -ErrorAction SilentlyContinue
      if ($foundTurx) { $turxFiles += $foundTurx }
      foreach ($pattern in @('Syndicator.lua', 'Baganator.lua')) {
        $foundBag = Get-ChildItem -Path $wtf -Filter $pattern -Recurse -File -ErrorAction SilentlyContinue
        if ($foundBag) { $bagFiles += $foundBag }
      }
    }
  }
  $bestTurx = $turxFiles | Sort-Object LastWriteTimeUtc -Descending | Select-Object -First 1
  $bestBag = $bagFiles | Sort-Object LastWriteTimeUtc -Descending | Select-Object -First 1

  if ($bestTurx -and $bestBag) {
    if ($bestTurx.LastWriteTimeUtc.AddMinutes(2) -ge $bestBag.LastWriteTimeUtc) {
      return $bestTurx
    }
    return $bestBag
  }
  if ($bestTurx) { return $bestTurx }
  return $bestBag
}

function Compute-Sha256([string]$text) {
  $sha = [System.Security.Cryptography.SHA256]::Create()
  $bytes = $sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($text))
  return ([BitConverter]::ToString($bytes)).Replace('-', '')
}

$file = Select-BestSavedVarFile
if (-not $file) {
  Write-Log "Henuz TURXBankSync.lua veya Syndicator.lua bulunamadi."
  Write-Host "  (Henuz taranmis banka dosyasi bulunamadi; oyuna girip Guild Bank acinca otomatik aktarilacak.)" -ForegroundColor Yellow
  exit 0
}

try {
  $raw = Get-Content -Path $file.FullName -Raw -Encoding UTF8
  if (-not $raw) { exit 0 }

  $bodyJson = $null
  $hashSource = $null
  $sourceKey = $file.Name.ToLowerInvariant()

  if ($file.Name -ieq 'TURXBankSync.lua') {
    $m = [regex]::Match($raw, '\["payloadB64"\]\s*=\s*"([A-Za-z0-9+/=\s]+)"')
    if (-not $m.Success) { exit 0 }
    $b64 = ($m.Groups[1].Value -replace '\s+', '')
    if ($b64.Length -lt 20) { exit 0 }
    $hashSource = "turx:$b64"
    $bodyJson = (@{ payloadB64 = $b64 } | ConvertTo-Json -Compress)
  } else {
    $guildsBlock = Extract-GuildsLuaBlock $raw
    if (-not $guildsBlock -or $guildsBlock.Length -lt 25) {
      Write-Log "Syndicator/Baganator icinde Guilds verisi bulunamadi."
      exit 0
    }
    $wrappedLua = "SYNDICATOR_DATA = {`n  [`"Guilds`"] = $guildsBlock,`n}"
    $hashSource = "baganator:$guildsBlock"
    $bodyJson = (@{
      rawLua    = $wrappedLua
      scannedBy = "Baganator ($env:USERNAME)"
    } | ConvertTo-Json -Compress)
  }

  $hash = Compute-Sha256 $hashSource
  if (-not $Force -and $LastHashes.ContainsKey($sourceKey) -and $LastHashes[$sourceKey] -eq $hash) {
    exit 0
  }

  $headers = @{
    'Authorization' = "Bearer $SyncToken"
    'Content-Type'  = 'application/json; charset=utf-8'
  }

  $resp = Invoke-RestMethod -Uri $ApiUrl -Method Post -Headers $headers -Body ([System.Text.Encoding]::UTF8.GetBytes($bodyJson)) -TimeoutSec 25
  if ($resp -and $resp.ok) {
    $LastHashes[$sourceKey] = $hash
    Set-Content -Path $StatePath -Value ($LastHashes | ConvertTo-Json -Compress) -Encoding UTF8
    $okMsg = "SENKRONIZE EDILDI [$($file.Name)]! Sekme: $($resp.tabCount) | Esya cesidi: $($resp.itemCount) | Toplam adet: $($resp.totalQty) | Log: $($resp.historyCount)"
    Write-Log $okMsg
    Write-Host "  + $okMsg" -ForegroundColor Green
  } else {
    Write-Log "Sunucu beklenmeyen yanit dondu [$($file.Name)]"
  }
} catch {
  Write-Log "Gonderim hatasi [$($file.Name)]: $($_.Exception.Message)"
  Write-Host "  ! Gonderim hatasi: $($_.Exception.Message)" -ForegroundColor Red
  exit 1
}
