# TURX Bank Sync - Automatic Background Watcher (Baganator / Syndicator + TURXBankSync)
# Watches WoW SavedVariables\Syndicator.lua (Baganator), Baganator.lua, and TURXBankSync.lua.
# Whenever Guild Bank data changes, pushes ONLY the Guilds table to TURX Guild Dashboard automatically.

$ErrorActionPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ConfigDir = Join-Path $env:LOCALAPPDATA 'TURXBankSync'
$ConfigPath = Join-Path $ConfigDir 'config.json'
$LogPath = Join-Path $ConfigDir 'watcher.log'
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
  exit 1
}

$Config = Get-Content -Path $ConfigPath -Raw -Encoding UTF8 | ConvertFrom-Json
$ApiUrl = [string]$Config.apiUrl
$SyncToken = [string]$Config.syncToken
$WatchRoots = @($Config.watchRoots | Where-Object { $_ -and (Test-Path $_) })

if (-not $ApiUrl -or -not $SyncToken) {
  Write-Log "apiUrl veya syncToken eksik."
  exit 1
}

$script:LastHashes = @{}
if (Test-Path $StatePath) {
  try {
    $parsedState = Get-Content -Path $StatePath -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($parsedState) {
      foreach ($prop in $parsedState.PSObject.Properties) {
        $script:LastHashes[$prop.Name] = [string]$prop.Value
      }
    }
  } catch {}
}

function Save-State {
  $json = $script:LastHashes | ConvertTo-Json -Compress
  Set-Content -Path $StatePath -Value $json -Encoding UTF8
}

Write-Log "TURXBankSync Watcher baslatildi (Baganator/Syndicator + Guild Bank Log destekli). Hedef: $ApiUrl | Izlenen klasor: $($WatchRoots.Count)"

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
    # Prefer TURXBankSync.lua (has Guild Bank logs) unless Baganator is >2 minutes newer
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

function Sync-File($file) {
  if (-not $file) { return $false }
  try {
    $raw = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    if (-not $raw) { return $false }

    $bodyJson = $null
    $hashSource = $null
    $sourceKey = $file.Name.ToLowerInvariant()

    if ($file.Name -ieq 'TURXBankSync.lua') {
      $m = [regex]::Match($raw, '\["payloadB64"\]\s*=\s*"([A-Za-z0-9+/=\s]+)"')
      if (-not $m.Success) { return $false }
      $b64 = ($m.Groups[1].Value -replace '\s+', '')
      if ($b64.Length -lt 20) { return $false }
      $hashSource = "turx:$b64"
      $bodyJson = (@{ payloadB64 = $b64 } | ConvertTo-Json -Compress)
    } else {
      $guildsBlock = Extract-GuildsLuaBlock $raw
      if (-not $guildsBlock -or $guildsBlock.Length -lt 25) { return $false }
      $wrappedLua = "SYNDICATOR_DATA = {`n  [`"Guilds`"] = $guildsBlock,`n}"
      $hashSource = "baganator:$guildsBlock"
      $bodyJson = (@{
        rawLua    = $wrappedLua
        scannedBy = "Baganator ($env:USERNAME)"
      } | ConvertTo-Json -Compress)
    }

    $hash = Compute-Sha256 $hashSource
    if ($script:LastHashes.ContainsKey($sourceKey) -and $script:LastHashes[$sourceKey] -eq $hash) {
      return $false
    }

    $headers = @{
      'Authorization' = "Bearer $SyncToken"
      'Content-Type'  = 'application/json; charset=utf-8'
    }

    $resp = Invoke-RestMethod -Uri $ApiUrl -Method Post -Headers $headers -Body ([System.Text.Encoding]::UTF8.GetBytes($bodyJson)) -TimeoutSec 25
    if ($resp -and $resp.ok) {
      $script:LastHashes[$sourceKey] = $hash
      Save-State
      Write-Log "SENKRONIZE EDILDI [$($file.Name)]! Sekme: $($resp.tabCount) | Esya cesidi: $($resp.itemCount) | Toplam adet: $($resp.totalQty) | Log: $($resp.historyCount)"
      return $true
    } else {
      Write-Log "Sunucu beklenmeyen yanit dondu [$($file.Name)]: $($resp | ConvertTo-Json -Compress)"
      return $false
    }
  } catch {
    Write-Log "Gonderim hatasi [$($file.Name)]: $($_.Exception.Message)"
    return $false
  }
}

# Initial sync on startup
Sync-File (Select-BestSavedVarFile) | Out-Null

# Lightweight 5-second background polling
while ($true) {
  Start-Sleep -Seconds 5
  Sync-File (Select-BestSavedVarFile) | Out-Null
}
