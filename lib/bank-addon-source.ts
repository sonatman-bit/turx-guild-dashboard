export const TURX_ADDON_VERSION = '1.0.0'

export const TURX_ADDON_TOC = `## Interface: 16001, 11507, 11506, 11505, 11504, 20504, 30403, 110007
## Title: |cffd4af37TURX|r Bank Sync
## Notes: Guild Bank'i otomatik tarar ve TURX Guild Dashboard'a aktarir.
## Author: TURX Guild
## Version: ${TURX_ADDON_VERSION}
## SavedVariables: TURXBankSyncDB

TURXBankSync.lua
`

export const TURX_ADDON_LUA = `-- TURX Bank Sync v${TURX_ADDON_VERSION}
-- Guild Bank'i acildiginda tum sekmeleri otomatik tarar, TURXBankSyncDB'ye yazar.
-- Arka plan takipci (watcher) /reload veya oyundan cikista siteye otomatik gonderir.

local ADDON_NAME = "TURXBankSync"
local PREFIX = "|cffd4af37[TURXBankSync]|r "
local MAX_TABS_FALLBACK = 8
local SLOTS_PER_TAB = 98

local GetItemInfoCompat = (C_Item and C_Item.GetItemInfo) or GetItemInfo
local GetContainerNumSlotsCompat = (C_Container and C_Container.GetContainerNumSlots) or GetContainerNumSlots
local GetContainerItemInfoCompat = (C_Container and C_Container.GetContainerItemInfo) or GetContainerItemInfo
local GetContainerItemLinkCompat = (C_Container and C_Container.GetContainerItemLink) or GetContainerItemLink

local function AfterDelay(seconds, fn)
  if C_Timer and C_Timer.After then
    C_Timer.After(seconds, fn)
    return
  end
  local f = CreateFrame("Frame")
  local elapsed = 0
  f:SetScript("OnUpdate", function(self, dt)
    elapsed = elapsed + dt
    if elapsed >= seconds then
      self:SetScript("OnUpdate", nil)
      fn()
    end
  end)
end

-- Pure Lua Base64 encoder (UTF-8 / SavedVariables escaping safe)
local B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
local function Base64Encode(data)
  return ((data:gsub(".", function(x)
    local r, b = "", x:byte()
    for i = 8, 1, -1 do
      r = r .. (b % 2 ^ i - b % 2 ^ (i - 1) > 0 and "1" or "0")
    end
    return r
  end) .. "0000"):gsub("%d%d%d?%d?%d?%d?", function(x)
    if #x < 6 then
      return ""
    end
    local c = 0
    for i = 1, 6 do
      c = c + (x:sub(i, i) == "1" and 2 ^ (6 - i) or 0)
    end
    return B64_CHARS:sub(c + 1, c + 1)
  end) .. ({ "", "==", "=" })[#data % 3 + 1])
end

-- Pure Lua JSON encoder
local function JsonEscape(str)
  str = tostring(str or "")
  str = str:gsub("\\\\", "\\\\\\\\")
  str = str:gsub('"', '\\\\"')
  str = str:gsub("\\n", "\\\\n")
  str = str:gsub("\\r", "\\\\r")
  str = str:gsub("\\t", "\\\\t")
  str = str:gsub("[%z\\1-\\31]", "")
  return '"' .. str .. '"'
end

local function IsArray(tbl)
  local max = 0
  local count = 0
  for k, _ in pairs(tbl) do
    if type(k) ~= "number" or k < 1 or math.floor(k) ~= k then
      return false
    end
    if k > max then
      max = k
    end
    count = count + 1
  end
  return max == count
end

local function JsonEncode(val)
  local t = type(val)
  if val == nil then
    return "null"
  elseif t == "boolean" then
    return val and "true" or "false"
  elseif t == "number" then
    if val ~= val or val == math.huge or val == -math.huge then
      return "0"
    end
    return tostring(val)
  elseif t == "string" then
    return JsonEscape(val)
  elseif t == "table" then
    if IsArray(val) then
      local out = {}
      for i = 1, #val do
        out[i] = JsonEncode(val[i])
      end
      return "[" .. table.concat(out, ",") .. "]"
    else
      local out = {}
      for k, v in pairs(val) do
        if v ~= nil then
          out[#out + 1] = JsonEscape(tostring(k)) .. ":" .. JsonEncode(v)
        end
      end
      return "{" .. table.concat(out, ",") .. "}"
    end
  end
  return "null"
end

local COLOR_TO_QUALITY = {
  ["9d9d9d"] = 0,
  ["ffffff"] = 1,
  ["1eff00"] = 2,
  ["0070dd"] = 3,
  ["a335ee"] = 4,
  ["ff8000"] = 5,
  ["e6cc80"] = 6,
}

local function ParseItemLink(link)
  if not link or type(link) ~= "string" then
    return 0, nil, 1
  end
  local itemId = tonumber(link:match("item:(%d+)")) or 0
  local name = link:match("%[(.-)%]")
  local hex = link:match("|cff(%x%x%x%x%x%x)")
  local quality = (hex and COLOR_TO_QUALITY[hex:lower()]) or 1
  return itemId, name, quality
end

local function ExtractIconSlug(texture)
  if type(texture) ~= "string" then
    return nil
  end
  local slug = texture:match("([^\\\\/]+)$")
  if not slug then
    return nil
  end
  slug = slug:gsub("%.[a-zA-Z0-9]+$", ""):lower()
  if slug ~= "" then
    return slug
  end
  return nil
end

local function FormatCopper(copper)
  copper = tonumber(copper) or 0
  local g = math.floor(copper / 10000)
  local s = math.floor((copper % 10000) / 100)
  local c = copper % 100
  return string.format("%dg %ds %dc", g, s, c)
end

local function FormatLogAge(year, month, day, hour)
  year = tonumber(year) or 0
  month = tonumber(month) or 0
  day = tonumber(day) or 0
  hour = tonumber(hour) or 0
  if year > 0 then
    return year .. " yil once"
  elseif month > 0 then
    return month .. " ay once"
  elseif day > 0 then
    return day .. " gun once"
  elseif hour > 0 then
    return hour .. " sa once"
  end
  return "Az once"
end

-- State
local isGuildBankOpen = false
local isBankAltOpen = false
local scanQueued = false
local lastSummaryKey = ""
local syncButton = nil
local exportFrame = nil

local function EnsureDB()
  if type(TURXBankSyncDB) ~= "table" then
    TURXBankSyncDB = {}
  end
end

local function SavePayload(payload, announce)
  EnsureDB()
  local jsonStr = JsonEncode(payload)
  local b64Str = Base64Encode(jsonStr)

  TURXBankSyncDB.version = "${TURX_ADDON_VERSION}"
  TURXBankSyncDB.updatedAt = time()
  TURXBankSyncDB.guildName = payload.guildName
  TURXBankSyncDB.realm = payload.realm
  TURXBankSyncDB.scannedBy = payload.scannedBy
  TURXBankSyncDB.source = payload.source
  TURXBankSyncDB.moneyCopper = payload.moneyCopper
  TURXBankSyncDB.tabCount = #payload.tabs
  TURXBankSyncDB.itemCount = #payload.items
  TURXBankSyncDB.payloadJson = jsonStr
  TURXBankSyncDB.payloadB64 = b64Str

  if announce then
    local totalQty = 0
    for i = 1, #payload.items do
      totalQty = totalQty + (payload.items[i].qty or 0)
    end
    local summaryKey = string.format("%s:%d:%d:%d", payload.source, #payload.tabs, totalQty, payload.moneyCopper)
    if summaryKey ~= lastSummaryKey then
      lastSummaryKey = summaryKey
      print(
        PREFIX
          .. string.format(
            "Tarama tamamlandi: |cffffffff%d sekme|r, |cffffffff%d esya|r, |cffd4af37%s|r. /reload veya oyundan cikista siteye otomatik aktarilir.",
            #payload.tabs,
            totalQty,
            FormatCopper(payload.moneyCopper)
          )
      )
    end
  end
end

local function CollectGuildBankLogs(numTabs, scanNow)
  local logs = {}
  local nowTs = scanNow or time()
  local function CalcApproxTs(year, month, day, hour)
    local offset = ((tonumber(year) or 0) * 365 + (tonumber(month) or 0) * 30 + (tonumber(day) or 0)) * 86400
      + (tonumber(hour) or 0) * 3600
    return nowTs - offset
  end

  if GetNumGuildBankTransactions and GetGuildBankTransaction then
    for tab = 1, numTabs do
      local tabName = GetGuildBankTabInfo and select(1, GetGuildBankTabInfo(tab)) or ("Sekme " .. tab)
      local numTx = GetNumGuildBankTransactions(tab) or 0
      for i = numTx, 1, -1 do
        local txType, player, itemLink, count, _, _, year, month, day, hour = GetGuildBankTransaction(tab, i)
        if txType and player then
          local _, itemName = ParseItemLink(itemLink)
          if itemName then
            logs[#logs + 1] = {
              type = txType,
              player = player,
              itemName = itemName,
              count = tonumber(count) or 1,
              tabName = tabName,
              ageText = FormatLogAge(year, month, day, hour),
              approxTs = CalcApproxTs(year, month, day, hour),
            }
          end
        end
        if #logs >= 180 then
          break
        end
      end
      if #logs >= 180 then
        break
      end
    end
  end

  if GetNumGuildBankMoneyTransactions and GetGuildBankMoneyTransaction then
    local numMoney = GetNumGuildBankMoneyTransactions() or 0
    for i = numMoney, 1, -1 do
      local txType, player, amount, year, month, day, hour = GetGuildBankMoneyTransaction(i)
      if txType and player and amount and amount > 0 then
        local mappedType = "money_deposit"
        if txType == "withdraw" then
          mappedType = "money_withdraw"
        elseif txType == "repair" then
          mappedType = "repair"
        end
        logs[#logs + 1] = {
          type = mappedType,
          player = player,
          amountCopper = tonumber(amount) or 0,
          ageText = FormatLogAge(year, month, day, hour),
          approxTs = CalcApproxTs(year, month, day, hour),
        }
      end
      if #logs >= 220 then
        break
      end
    end
  end

  return logs
end

local function ScanGuildBank(announce)
  if not isGuildBankOpen then
    return false
  end
  if not GetNumGuildBankTabs or not GetGuildBankItemLink then
    return false
  end

  local numTabs = GetNumGuildBankTabs() or 0
  if numTabs <= 0 then
    return false
  end

  local guildName = GetGuildInfo("player") or "TURX"
  local realm = GetRealmName() or "WoW: Forever"
  local playerName = UnitName("player") or "Officer"
  local moneyCopper = (GetGuildBankMoney and GetGuildBankMoney()) or 0

  local tabs = {}
  local items = {}

  for tab = 1, numTabs do
    local tabName, tabIcon, isViewable = GetGuildBankTabInfo(tab)
    if isViewable == nil or isViewable then
      local safeTabName = (tabName and tabName ~= "") and tabName or ("Sekme " .. tab)
      local tabItemTotal = 0
      local tabSlotsUsed = 0

      for slot = 1, SLOTS_PER_TAB do
        local link = GetGuildBankItemLink(tab, slot)
        if link then
          local texture, itemCount = GetGuildBankItemInfo(tab, slot)
          local count = tonumber(itemCount) or 1
          if count < 1 then
            count = 1
          end

          local linkItemId, linkName, linkQuality = ParseItemLink(link)
          local infoName, _, infoQuality, _, _, itemType, itemSubType, _, _, infoTexture, _, classId, subClassId =
            GetItemInfoCompat(link)

          local finalName = infoName or linkName
          if finalName and finalName ~= "" then
            tabSlotsUsed = tabSlotsUsed + 1
            tabItemTotal = tabItemTotal + count
            items[#items + 1] = {
              itemId = linkItemId,
              name = finalName,
              qty = count,
              quality = infoQuality or linkQuality or 1,
              itemType = itemType,
              itemSubType = itemSubType,
              classId = classId,
              subClassId = subClassId,
              icon = ExtractIconSlug(texture) or ExtractIconSlug(infoTexture),
              tabIndex = tab,
              tabName = safeTabName,
            }
          end
        end
      end

      tabs[#tabs + 1] = {
        index = tab,
        name = safeTabName,
        icon = ExtractIconSlug(tabIcon),
        itemCount = tabItemTotal,
        slotCount = tabSlotsUsed,
      }
    end
  end

  local scanNow = time()
  local payload = {
    guildName = guildName,
    realm = realm,
    scannedBy = playerName,
    timestamp = scanNow,
    source = "guild_bank",
    moneyCopper = moneyCopper,
    tabs = tabs,
    items = items,
    recentLogs = CollectGuildBankLogs(numTabs, scanNow),
  }

  SavePayload(payload, announce)
  return true
end

local function ScanBankAlt(announce)
  local guildName = GetGuildInfo("player") or "TURX"
  local realm = GetRealmName() or "WoW: Forever"
  local playerName = UnitName("player") or "BankAlt"
  local moneyCopper = (GetMoney and GetMoney()) or 0

  local bags = {
    { id = 0, tabIndex = 1, tabName = "Cantalar" },
    { id = 1, tabIndex = 1, tabName = "Cantalar" },
    { id = 2, tabIndex = 1, tabName = "Cantalar" },
    { id = 3, tabIndex = 1, tabName = "Cantalar" },
    { id = 4, tabIndex = 1, tabName = "Cantalar" },
  }

  if isBankAltOpen then
    bags[#bags + 1] = { id = -1, tabIndex = 2, tabName = "Kisisel Banka" }
    for bagId = 5, 11 do
      bags[#bags + 1] = { id = bagId, tabIndex = 2, tabName = "Kisisel Banka" }
    end
  end

  local items = {}
  local tabStats = {
    [1] = { index = 1, name = "Cantalar", itemCount = 0, slotCount = 0 },
  }
  if isBankAltOpen then
    tabStats[2] = { index = 2, name = "Kisisel Banka", itemCount = 0, slotCount = 0 }
  end

  for _, bag in ipairs(bags) do
    local numSlots = (GetContainerNumSlotsCompat and GetContainerNumSlotsCompat(bag.id)) or 0
    for slot = 1, numSlots do
      local link = nil
      local count = 1
      local texture = nil

      if C_Container and C_Container.GetContainerItemInfo then
        local info = C_Container.GetContainerItemInfo(bag.id, slot)
        if info then
          link = info.hyperlink
          count = info.stackCount or 1
          texture = info.iconFileID
        end
      elseif GetContainerItemInfoCompat then
        local tex, cnt, _, _, _, _, itemLink = GetContainerItemInfoCompat(bag.id, slot)
        texture = tex
        count = cnt or 1
        link = itemLink or (GetContainerItemLinkCompat and GetContainerItemLinkCompat(bag.id, slot))
      end

      if link then
        local linkItemId, linkName, linkQuality = ParseItemLink(link)
        local infoName, _, infoQuality, _, _, itemType, itemSubType, _, _, infoTexture, _, classId, subClassId =
          GetItemInfoCompat(link)
        local finalName = infoName or linkName
        if finalName and finalName ~= "" then
          local st = tabStats[bag.tabIndex]
          st.slotCount = st.slotCount + 1
          st.itemCount = st.itemCount + count
          items[#items + 1] = {
            itemId = linkItemId,
            name = finalName,
            qty = count,
            quality = infoQuality or linkQuality or 1,
            itemType = itemType,
            itemSubType = itemSubType,
            classId = classId,
            subClassId = subClassId,
            icon = ExtractIconSlug(texture) or ExtractIconSlug(infoTexture),
            tabIndex = bag.tabIndex,
            tabName = bag.tabName,
          }
        end
      end
    end
  end

  local tabs = {}
  for i = 1, 2 do
    if tabStats[i] then
      tabs[#tabs + 1] = tabStats[i]
    end
  end

  local payload = {
    guildName = guildName,
    realm = realm,
    scannedBy = playerName,
    timestamp = time(),
    source = "bank_alt",
    moneyCopper = moneyCopper,
    tabs = tabs,
    items = items,
    recentLogs = {},
  }

  SavePayload(payload, announce)
end

local function ScheduleGuildBankScan(announce)
  if scanQueued then
    return
  end
  scanQueued = true
  AfterDelay(0.45, function()
    scanQueued = false
    ScanGuildBank(announce)
  end)
end

local function AttachSyncButton()
  if syncButton or not GuildBankFrame then
    return
  end
  local btn = CreateFrame("Button", "TURXBankSyncReloadButton", GuildBankFrame, "UIPanelButtonTemplate")
  btn:SetSize(156, 22)
  btn:SetText("TURX Siteye Gonder")
  btn:SetPoint("TOPRIGHT", GuildBankFrame, "TOPRIGHT", -38, -8)
  btn:SetScript("OnClick", function()
    ScanGuildBank(true)
    print(PREFIX .. "Veri kaydediliyor ve arayuz yenileniyor...")
    AfterDelay(0.15, function()
      ReloadUI()
    end)
  end)
  btn:SetScript("OnEnter", function(self)
    GameTooltip:SetOwner(self, "ANCHOR_TOP")
    GameTooltip:SetText("TURX Guild Bank Senkronizasyonu", 0.83, 0.69, 0.22)
    GameTooltip:AddLine("Tarama sonucunu diske yazar (/reload) ve arka plan takipci 1-2 saniye icinde siteyi gunceller.", 1, 1, 1, true)
    GameTooltip:Show()
  end)
  btn:SetScript("OnLeave", function()
    GameTooltip:Hide()
  end)
  syncButton = btn
end

local function ShowExportWindow()
  EnsureDB()
  if not TURXBankSyncDB.payloadB64 then
    print(PREFIX .. "Henuz taranmis banka verisi yok. Once Guild Bank'i acin veya '/turxbank bankalt' yazin.")
    return
  end

  if not exportFrame then
    local f = CreateFrame("Frame", "TURXBankSyncExportFrame", UIParent, BackdropTemplateMixin and "BackdropTemplate" or nil)
    f:SetSize(520, 280)
    f:SetPoint("CENTER")
    f:SetFrameStrata("DIALOG")
    f:SetMovable(true)
    f:EnableMouse(true)
    f:RegisterForDrag("LeftButton")
    f:SetScript("OnDragStart", f.StartMoving)
    f:SetScript("OnDragStop", f.StopMovingOrSizing)
    if f.SetBackdrop then
      f:SetBackdrop({
        bgFile = "Interface\\\\DialogFrame\\\\UI-DialogBox-Background",
        edgeFile = "Interface\\\\DialogFrame\\\\UI-DialogBox-Border",
        tile = true,
        tileSize = 32,
        edgeSize = 16,
        insets = { left = 4, right = 4, top = 4, bottom = 4 },
      })
    end

    local title = f:CreateFontString(nil, "OVERLAY", "GameFontNormalLarge")
    title:SetPoint("TOPLEFT", 16, -14)
    title:SetText("|cffd4af37TURX|r Guild Bank Verisi (Ctrl+C)")

    local closeBtn = CreateFrame("Button", nil, f, "UIPanelCloseButton")
    closeBtn:SetPoint("TOPRIGHT", -4, -4)

    local scroll = CreateFrame("ScrollFrame", "TURXBankSyncExportScroll", f, "UIPanelScrollFrameTemplate")
    scroll:SetPoint("TOPLEFT", 16, -44)
    scroll:SetPoint("BOTTOMRIGHT", -36, 44)

    local edit = CreateFrame("EditBox", "TURXBankSyncExportEdit", scroll)
    edit:SetMultiLine(true)
    edit:SetFontObject(ChatFontNormal)
    edit:SetWidth(456)
    edit:SetAutoFocus(true)
    edit:SetScript("OnEscapePressed", function()
      f:Hide()
    end)
    scroll:SetScrollChild(edit)
    f.edit = edit

    local reloadBtn = CreateFrame("Button", nil, f, "UIPanelButtonTemplate")
    reloadBtn:SetSize(190, 24)
    reloadBtn:SetPoint("BOTTOMRIGHT", -16, 12)
    reloadBtn:SetText("Otomatik Gonder (/reload)")
    reloadBtn:SetScript("OnClick", function()
      f:Hide()
      ReloadUI()
    end)

    exportFrame = f
  end

  exportFrame.edit:SetText(TURXBankSyncDB.payloadB64 or "")
  exportFrame:Show()
  exportFrame.edit:HighlightText()
  exportFrame.edit:SetFocus()
end

-- Event frame
local frame = CreateFrame("Frame")
frame:RegisterEvent("ADDON_LOADED")
frame:RegisterEvent("GUILDBANKFRAME_OPENED")
frame:RegisterEvent("GUILDBANKFRAME_CLOSED")
frame:RegisterEvent("GUILDBANKBAGSLOTS_CHANGED")
frame:RegisterEvent("GUILDBANK_UPDATE_TABS")
frame:RegisterEvent("GUILDBANK_UPDATE_MONEY")
frame:RegisterEvent("GUILDBANKLOG_UPDATE")
frame:RegisterEvent("BANKFRAME_OPENED")
frame:RegisterEvent("BANKFRAME_CLOSED")

frame:SetScript("OnEvent", function(_, event, arg1)
  if event == "ADDON_LOADED" and arg1 == ADDON_NAME then
    EnsureDB()
    print(PREFIX .. "Hazir! Guild Bank'i actiginizda otomatik tarar. Komut: |cffffffff/turxbank|r")
  elseif event == "GUILDBANKFRAME_OPENED" then
    isGuildBankOpen = true
    lastSummaryKey = ""
    local numTabs = (GetNumGuildBankTabs and GetNumGuildBankTabs()) or 0
    if numTabs == 0 then
      numTabs = MAX_TABS_FALLBACK
    end
    -- Query all viewable tabs & logs gently so every tab is cached automatically
    for tab = 1, numTabs do
      AfterDelay(0.2 + (tab - 1) * 0.3, function()
        if not isGuildBankOpen then
          return
        end
        local _, _, isViewable = GetGuildBankTabInfo(tab)
        if isViewable == nil or isViewable then
          if QueryGuildBankTab then
            QueryGuildBankTab(tab)
          end
          if QueryGuildBankLog then
            QueryGuildBankLog(tab)
          end
        end
      end)
    end
    AfterDelay(0.2 + numTabs * 0.32, function()
      if isGuildBankOpen and QueryGuildBankLog then
        local moneyLogTab = (MAX_GUILDBANK_TABS or 8) + 1
        QueryGuildBankLog(moneyLogTab)
      end
      ScheduleGuildBankScan(true)
    end)
  elseif event == "GUILDBANKBAGSLOTS_CHANGED" or event == "GUILDBANK_UPDATE_TABS" or event == "GUILDBANK_UPDATE_MONEY" or event == "GUILDBANKLOG_UPDATE" then
    if isGuildBankOpen then
      ScheduleGuildBankScan(false)
    end
  elseif event == "GUILDBANKFRAME_CLOSED" then
    ScanGuildBank(true)
    isGuildBankOpen = false
  elseif event == "BANKFRAME_OPENED" then
    isBankAltOpen = true
  elseif event == "BANKFRAME_CLOSED" then
    isBankAltOpen = false
  end
end)

SLASH_TURXBANKSYNC1 = "/turxbank"
SLASH_TURXBANKSYNC2 = "/tb"
SlashCmdList["TURXBANKSYNC"] = function(msg)
  local cmd = (msg or ""):lower():gsub("^%s+", ""):gsub("%s+$", "")
  if cmd == "scan" then
    if isGuildBankOpen then
      ScanGuildBank(true)
    else
      print(PREFIX .. "Guild Bank acik degil. Guild Bank'i acin veya '/turxbank bankalt' kullanin.")
    end
  elseif cmd == "bankalt" then
    ScanBankAlt(true)
  elseif cmd == "sync" or cmd == "reload" then
    if isGuildBankOpen then
      ScanGuildBank(true)
    end
    ReloadUI()
  else
    ShowExportWindow()
  end
end
`

export function buildWatcherPowerShellScript(): string {
  return `# TURX Bank Sync - Automatic Background Watcher (Baganator / Syndicator + TURXBankSync)
# Watches WoW SavedVariables\\Syndicator.lua (Baganator), Baganator.lua, and TURXBankSync.lua.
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
  $m = [regex]::Match($raw, '(?:\\["Guilds"\\]|Guilds)\\s*=\\s*\\{')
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
      } elseif ($ch -eq '\\') {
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
    $wtf = Join-Path $root 'WTF\\Account'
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
      $m = [regex]::Match($raw, '\\["payloadB64"\\]\\s*=\\s*"([A-Za-z0-9+/=\\s]+)"')
      if (-not $m.Success) { return $false }
      $b64 = ($m.Groups[1].Value -replace '\\s+', '')
      if ($b64.Length -lt 20) { return $false }
      $hashSource = "turx:$b64"
      $bodyJson = (@{ payloadB64 = $b64 } | ConvertTo-Json -Compress)
    } else {
      $guildsBlock = Extract-GuildsLuaBlock $raw
      if (-not $guildsBlock -or $guildsBlock.Length -lt 25) { return $false }
      $wrappedLua = "SYNDICATOR_DATA = {\`n  [\`"Guilds\`"] = $guildsBlock,\`n}"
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
`
}

export function buildOneClickInstallerBat(params: { apiUrl: string; syncToken: string }): string {
  const tocB64 = Buffer.from(TURX_ADDON_TOC, 'utf8').toString('base64')
  const luaB64 = Buffer.from(TURX_ADDON_LUA, 'utf8').toString('base64')
  const watcherB64 = Buffer.from(buildWatcherPowerShellScript(), 'utf8').toString('base64')

  const installerPs1 = `# TURX Bank Sync - Tek Tik Otomatik Kurulum (Baganator / Syndicator Destekli)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ApiUrl = '${params.apiUrl.replace(/'/g, "''")}'
$SyncToken = '${params.syncToken.replace(/'/g, "''")}'
$TocB64 = '${tocB64}'
$LuaB64 = '${luaB64}'
$WatcherB64 = '${watcherB64}'

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host "  TURX Guild Bank - Otomatik Baganator / Addon Senkronu   " -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host ""

function Find-WowClientDirs {
  $candidates = New-Object System.Collections.Generic.List[string]

  foreach ($regPath in @(
    'HKLM:\\SOFTWARE\\WOW6432Node\\Blizzard Entertainment\\World of Warcraft',
    'HKLM:\\SOFTWARE\\Blizzard Entertainment\\World of Warcraft',
    'HKCU:\\SOFTWARE\\Blizzard Entertainment\\World of Warcraft'
  )) {
    try {
      $val = (Get-ItemProperty -Path $regPath -ErrorAction SilentlyContinue).InstallPath
      if ($val -and (Test-Path $val)) { $candidates.Add($val) }
    } catch {}
  }

  $drives = Get-PSDrive -PSProvider FileSystem | Where-Object { $_.Root -match '^[A-Z]:\\\\$' }
  foreach ($d in $drives) {
    foreach ($sub in @(
      'Program Files (x86)\\World of Warcraft',
      'Program Files\\World of Warcraft',
      'Games\\World of Warcraft',
      'World of Warcraft',
      'WoW',
      'Blizzard\\World of Warcraft'
    )) {
      $p = Join-Path $d.Root $sub
      if (Test-Path $p) { $candidates.Add($p) }
    }
  }

  $clientDirs = New-Object System.Collections.Generic.List[string]
  foreach ($base in ($candidates | Select-Object -Unique)) {
    $flavors = Get-ChildItem -Path $base -Directory -ErrorAction SilentlyContinue | Where-Object {
      $_.Name -match '^_.*_$' -or (Test-Path (Join-Path $_.FullName 'Interface'))
    }
    if ($flavors) {
      foreach ($fl in $flavors) {
        if ((Test-Path (Join-Path $fl.FullName 'Interface')) -or (Test-Path (Join-Path $fl.FullName 'WTF'))) {
          $clientDirs.Add($fl.FullName)
        }
      }
    }
    if ((Test-Path (Join-Path $base 'Interface')) -or (Test-Path (Join-Path $base 'WTF'))) {
      $clientDirs.Add($base)
    }
  }

  return @($clientDirs | Select-Object -Unique)
}

$wowDirs = @(Find-WowClientDirs)

if ($wowDirs.Count -eq 0) {
  Write-Host "WoW klasoru otomatik bulunamadi. Lutfen acilan pencereden WoW klasorunuzu (orn: _forever_ veya World of Warcraft) secin..." -ForegroundColor Cyan
  Add-Type -AssemblyName System.Windows.Forms
  $dialog = New-Object System.Windows.Forms.FolderBrowserDialog
  $dialog.Description = "World of Warcraft (veya _forever_) klasorunu secin"
  if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
    $picked = $dialog.SelectedPath
    $subFlavors = @(Get-ChildItem -Path $picked -Directory -ErrorAction SilentlyContinue | Where-Object {
      $_.Name -match '^_.*_$' -and ((Test-Path (Join-Path $_.FullName 'Interface')) -or (Test-Path (Join-Path $_.FullName 'WTF')))
    })
    if ($subFlavors.Count -gt 0) {
      $wowDirs = @($subFlavors | ForEach-Object { $_.FullName })
    } else {
      $wowDirs = @($picked)
    }
  } else {
    Write-Host "Kurulum iptal edildi." -ForegroundColor Red
    Read-Host "Cikmak icin Enter'a basin"
    exit 1
  }
}

$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$Utf8Bom = New-Object System.Text.UTF8Encoding($true)
$TocText = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($TocB64))
$LuaText = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($LuaB64))
$WatcherText = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($WatcherB64))

Write-Host "[1/4] Sessiz TURXBankSync log + stok toplayici kuruluyor (Baganator ile tam uyumlu)..." -ForegroundColor Cyan
$hasBaganator = $false
foreach ($dir in $wowDirs) {
  $wtf = Join-Path $dir 'WTF\\Account'
  $synFound = $null
  if (Test-Path $wtf) {
    $synFound = Get-ChildItem -Path $wtf -Filter 'Syndicator.lua' -Recurse -File -ErrorAction SilentlyContinue | Select-Object -First 1
  }
  $bagAddon = Join-Path $dir 'Interface\\AddOns\\Baganator'
  if ($synFound -or (Test-Path $bagAddon)) {
    $hasBaganator = $true
  }
  # Always install silent TURXBankSync (zero UI interference with Baganator; captures Guild Bank logs & top contributors)
  $addonDir = Join-Path $dir 'Interface\\AddOns\\TURXBankSync'
  New-Item -ItemType Directory -Path $addonDir -Force | Out-Null
  [System.IO.File]::WriteAllText((Join-Path $addonDir 'TURXBankSync.toc'), $TocText, $Utf8NoBom)
  [System.IO.File]::WriteAllText((Join-Path $addonDir 'TURXBankSync.lua'), $LuaText, $Utf8NoBom)
  Write-Host "  + Kuruldu: $addonDir" -ForegroundColor Green
}

Write-Host "[2/4] Otomatik arka plan senkronizasyon servisi hazirlaniyor..." -ForegroundColor Cyan
$AppDir = Join-Path $env:LOCALAPPDATA 'TURXBankSync'
New-Item -ItemType Directory -Path $AppDir -Force | Out-Null

$WatcherPath = Join-Path $AppDir 'watcher.ps1'
[System.IO.File]::WriteAllText($WatcherPath, $WatcherText, $Utf8Bom)

$ConfigObj = [ordered]@{
  apiUrl      = $ApiUrl
  syncToken   = $SyncToken
  watchRoots  = $wowDirs
  installedAt = (Get-Date).ToString('o')
}
$ConfigJson = $ConfigObj | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText((Join-Path $AppDir 'config.json'), $ConfigJson, $Utf8NoBom)

# Reset hashes so initial sync pushes immediately after setup
Remove-Item -Path (Join-Path $AppDir 'last-hash.txt') -Force -ErrorAction SilentlyContinue
Remove-Item -Path (Join-Path $AppDir 'last-hashes.json') -Force -ErrorAction SilentlyContinue

$VbsPath = Join-Path $AppDir 'Start-TURXBankSync.vbs'
$VbsContent = 'Set WshShell = CreateObject("WScript.Shell")' + "\`r\`n" +
  'WshShell.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & "' + $WatcherPath + '" & """", 0, False' + "\`r\`n"
[System.IO.File]::WriteAllText($VbsPath, $VbsContent, $Utf8NoBom)

Write-Host "[3/4] Eski takipci yenileniyor ve arka planda baslatiliyor..." -ForegroundColor Cyan
try {
  $oldProcs = Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object {
    $_.CommandLine -like '*TURXBankSync*watcher.ps1*'
  }
  foreach ($p in $oldProcs) {
    Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue
  }
} catch {}

Start-Process -FilePath 'wscript.exe' -ArgumentList "\`"$VbsPath\`""

Write-Host "[4/4] Windows baslangicina otomatik ekleniyor..." -ForegroundColor Cyan
try {
  $StartupDir = [Environment]::GetFolderPath('Startup')
  $ShortcutPath = Join-Path $StartupDir 'TURXBankSync.lnk'
  $Wsh = New-Object -ComObject WScript.Shell
  $Sc = $Wsh.CreateShortcut($ShortcutPath)
  $Sc.TargetPath = 'wscript.exe'
  $Sc.Arguments = "\`"$VbsPath\`""
  $Sc.WorkingDirectory = $AppDir
  $Sc.Description = 'TURX Guild Bank Otomatik Senkronizasyon'
  $Sc.Save()
  Write-Host "  + Baslangica eklendi (PC acilinca otomatik baslar)" -ForegroundColor Green
} catch {
  Write-Host "  ! Baslangic kisayolu eklenemedi (manuel baslatma: $VbsPath)" -ForegroundColor Yellow
}

# Wait 4 seconds and check if initial Baganator sync already succeeded
Start-Sleep -Seconds 4
$LogPath = Join-Path $AppDir 'watcher.log'
if (Test-Path $LogPath) {
  $recent = Get-Content -Path $LogPath -Tail 5
  Write-Host ""
  Write-Host "Son takipci durumu:" -ForegroundColor Cyan
  foreach ($line in $recent) {
    Write-Host "  $line" -ForegroundColor Gray
  }
}

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  KURULUM TAMAMLANDI! ARTIK HICBIR SEY YAPMANA GEREK YOK! " -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
Write-Host ""
if ($hasBaganator) {
  Write-Host "Baganator/Syndicator aktif! Her gun normal sekilde oyuna girip" -ForegroundColor White
  Write-Host "Guild Bank'i actiginda ve oyundan ciktiginda (veya /reload'da)" -ForegroundColor White
  Write-Host "TURX Dashboard OTOMATIK guncellenecektir." -ForegroundColor Yellow
} else {
  Write-Host "Oyuna girip Guild Bank'i acman yeterli; cikista veya /reload'da" -ForegroundColor White
  Write-Host "TURX Dashboard OTOMATIK guncellenecektir." -ForegroundColor Yellow
}
Write-Host ""
Write-Host "Log dosyasi: $LogPath" -ForegroundColor DarkGray
Write-Host ""
Read-Host "Pencereyi kapatmak icin Enter'a basin"
`

  const ps1B64 = Buffer.from(installerPs1, 'utf8').toString('base64')
  const b64Lines = ps1B64.match(/.{1,76}/g)?.join('\r\n') || ps1B64

  return [
    '@echo off',
    'setlocal',
    'title TURX Guild Bank - Otomatik Kurulum',
    'set "B64FILE=%TEMP%\\TURXBankSync_Install.b64"',
    'set "PS1FILE=%TEMP%\\TURXBankSync_Install.ps1"',
    'del /f /q "%B64FILE%" "%PS1FILE%" >nul 2>&1',
    'echo Kurulum hazirlaniyor...',
    '(',
    ...b64Lines.split('\r\n').map((line) => `echo ${line}`),
    ') > "%B64FILE%"',
    'powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$b=[IO.File]::ReadAllText($env:B64FILE) -replace \'\\s+\',\'\'; [IO.File]::WriteAllBytes($env:PS1FILE, [Convert]::FromBase64String($b))"',
    'del /f /q "%B64FILE%" >nul 2>&1',
    'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%PS1FILE%"',
    'del /f /q "%PS1FILE%" >nul 2>&1',
    'endlocal',
    '',
  ].join('\r\n')
}
