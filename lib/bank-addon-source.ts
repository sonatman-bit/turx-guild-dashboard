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
    local logCount = (payload.recentLogs and #payload.recentLogs) or 0
    local summaryKey = string.format("%s:%d:%d:%d:%d", payload.source, #payload.tabs, totalQty, logCount, payload.moneyCopper)
    if summaryKey ~= lastSummaryKey then
      lastSummaryKey = summaryKey
      print(
        PREFIX
          .. string.format(
            "Tarama tamamlandi: |cffffffff%d sekme|r, |cffffffff%d esya|r, |cffffffff%d log|r, |cffd4af37%s|r.",
            #payload.tabs,
            totalQty,
            logCount,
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

local function SafeRegisterEvent(f, ev)
  pcall(f.RegisterEvent, f, ev)
end

local function IsGuildBankInteraction(interactionType)
  if Enum and Enum.PlayerInteractionType and Enum.PlayerInteractionType.GuildBanker then
    return interactionType == Enum.PlayerInteractionType.GuildBanker
  end
  return interactionType == 10
end

local function OnGuildBankOpened()
  isGuildBankOpen = true
  lastSummaryKey = ""
  local numTabs = (GetNumGuildBankTabs and GetNumGuildBankTabs()) or 0
  if numTabs == 0 then
    numTabs = MAX_TABS_FALLBACK
  end
  -- Query all viewable tabs & logs gently so every tab and log is cached automatically
  for tab = 1, numTabs do
    AfterDelay(0.2 + (tab - 1) * 0.35, function()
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
  AfterDelay(0.3 + numTabs * 0.38, function()
    if isGuildBankOpen and QueryGuildBankLog then
      local moneyLogTab = (MAX_GUILDBANK_TABS or 8) + 1
      QueryGuildBankLog(moneyLogTab)
    end
    AfterDelay(0.6, function()
      if isGuildBankOpen then
        ScanGuildBank(true)
      end
    end)
  end)
end

local function OnGuildBankClosed()
  if isGuildBankOpen then
    ScanGuildBank(true)
    isGuildBankOpen = false
  end
end

-- Event frame (pcall-guarded for WoW: Forever 16001 / Classic / Retail compatibility)
local frame = CreateFrame("Frame")
SafeRegisterEvent(frame, "ADDON_LOADED")
SafeRegisterEvent(frame, "PLAYER_INTERACTION_MANAGER_FRAME_SHOW")
SafeRegisterEvent(frame, "PLAYER_INTERACTION_MANAGER_FRAME_HIDE")
SafeRegisterEvent(frame, "GUILDBANKFRAME_OPENED")
SafeRegisterEvent(frame, "GUILDBANKFRAME_CLOSED")
SafeRegisterEvent(frame, "GUILDBANKBAGSLOTS_CHANGED")
SafeRegisterEvent(frame, "GUILDBANK_UPDATE_TABS")
SafeRegisterEvent(frame, "GUILDBANK_UPDATE_MONEY")
SafeRegisterEvent(frame, "GUILDBANKLOG_UPDATE")
SafeRegisterEvent(frame, "BANKFRAME_OPENED")
SafeRegisterEvent(frame, "BANKFRAME_CLOSED")

frame:SetScript("OnEvent", function(_, event, arg1)
  if event == "ADDON_LOADED" and arg1 == ADDON_NAME then
    EnsureDB()
    print(PREFIX .. "Hazir! Guild Bank'i actiginizda stok ve loglari otomatik tarar.")
  elseif event == "PLAYER_INTERACTION_MANAGER_FRAME_SHOW" then
    if IsGuildBankInteraction(arg1) then
      OnGuildBankOpened()
    elseif Enum and Enum.PlayerInteractionType and arg1 == Enum.PlayerInteractionType.Banker then
      isBankAltOpen = true
    end
  elseif event == "PLAYER_INTERACTION_MANAGER_FRAME_HIDE" then
    if IsGuildBankInteraction(arg1) then
      OnGuildBankClosed()
    elseif Enum and Enum.PlayerInteractionType and arg1 == Enum.PlayerInteractionType.Banker then
      isBankAltOpen = false
    end
  elseif event == "GUILDBANKFRAME_OPENED" then
    OnGuildBankOpened()
  elseif event == "GUILDBANKBAGSLOTS_CHANGED" or event == "GUILDBANK_UPDATE_TABS" or event == "GUILDBANK_UPDATE_MONEY" or event == "GUILDBANKLOG_UPDATE" then
    if isGuildBankOpen then
      ScheduleGuildBankScan(false)
    end
  elseif event == "GUILDBANKFRAME_CLOSED" then
    OnGuildBankClosed()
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
  return `# TURX Bank Sync - Tek Seferlik Senkronizasyon Scripti
# Windows Gorev Zamanlayici tarafindan gunde 1 kez calistirilir, degisiklik varsa gonderir ve hemen kapanir.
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
    $m = [regex]::Match($raw, '\\["payloadB64"\\]\\s*=\\s*"([A-Za-z0-9+/=\\s]+)"')
    if (-not $m.Success) { exit 0 }
    $b64 = ($m.Groups[1].Value -replace '\\s+', '')
    if ($b64.Length -lt 20) { exit 0 }
    $hashSource = "turx:$b64"
    $bodyJson = (@{ payloadB64 = $b64 } | ConvertTo-Json -Compress)
  } else {
    $guildsBlock = Extract-GuildsLuaBlock $raw
    if (-not $guildsBlock -or $guildsBlock.Length -lt 25) {
      Write-Log "Syndicator/Baganator icinde Guilds verisi bulunamadi."
      exit 0
    }
    $wrappedLua = "SYNDICATOR_DATA = {\`n  [\`"Guilds\`"] = $guildsBlock,\`n}"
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
`
}

/**
 * Generates a 100% plain-text, Kaspersky/AV-friendly PowerShell installer (.ps1).
 * No Base64 dropper, no .vbs/wscript, no Startup folder .lnk, no hidden infinite loop.
 * Uses official Windows Task Scheduler to run sync-bank.ps1 cleanly every hour.
 */
export function buildCleanInstallerPs1(params: { apiUrl: string; syncToken: string }): string {
  const safeApiUrl = params.apiUrl.replace(/'/g, "''")
  const safeToken = params.syncToken.replace(/'/g, "''")
  const syncScript = buildWatcherPowerShellScript()

  return `# TURX Guild Bank - Temiz & Seffaf Otomatik Kurulum (PowerShell)
# Bu dosya tamamen acik metindir (sifreleme / base64 / VBS / gizli servis icermez).
# 1) WoW klasorune sessiz TURXBankSync log toplayicisini kurar (Baganator ile tam uyumlu).
# 2) Resmi Windows Gorev Zamanlayici'ya gunluk 'TURXBankAutoSync' gorevini ekler (her gun 20:30).
# 3) Mevcut Baganator (Syndicator.lua) veriniz varsa ilk senkronizasyonu hemen yapar.

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ApiUrl = '${safeApiUrl}'
$SyncToken = '${safeToken}'

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host "   TURX Guild Bank - Otomatik Senkronizasyon Kurulumu     " -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host ""

function Find-WowClientDirs {
  $candidates = New-Object System.Collections.Generic.List[string]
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
  Write-Host "WoW klasoru otomatik bulunamadi. Lutfen acilan pencereden WoW klasorunuzu (orn: _forever_) secin..." -ForegroundColor Cyan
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

$TocText = @'
${TURX_ADDON_TOC.trimEnd()}
'@

$LuaText = @'
${TURX_ADDON_LUA.trimEnd()}
'@

$SyncScriptText = @'
${syncScript.trimEnd()}
'@

$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$Utf8Bom = New-Object System.Text.UTF8Encoding($true)

Write-Host "[1/3] Sessiz TURXBankSync log toplayici kuruluyor (Baganator ile tam uyumlu)..." -ForegroundColor Cyan
foreach ($dir in $wowDirs) {
  $addonDir = Join-Path $dir 'Interface\\AddOns\\TURXBankSync'
  New-Item -ItemType Directory -Path $addonDir -Force | Out-Null
  [System.IO.File]::WriteAllText((Join-Path $addonDir 'TURXBankSync.toc'), ($TocText + "\`r\`n"), $Utf8NoBom)
  [System.IO.File]::WriteAllText((Join-Path $addonDir 'TURXBankSync.lua'), ($LuaText + "\`r\`n"), $Utf8NoBom)
  Write-Host "  + Addon kuruldu: $addonDir" -ForegroundColor Green
}

Write-Host "[2/3] Resmi Windows Gorev Zamanlayici kaydediliyor (gunde 1 kez, 20:30)..." -ForegroundColor Cyan
$AppDir = Join-Path $env:LOCALAPPDATA 'TURXBankSync'
New-Item -ItemType Directory -Path $AppDir -Force | Out-Null

$SyncScriptPath = Join-Path $AppDir 'sync-bank.ps1'
[System.IO.File]::WriteAllText($SyncScriptPath, ($SyncScriptText + "\`r\`n"), $Utf8Bom)

$ConfigObj = [ordered]@{
  apiUrl      = $ApiUrl
  syncToken   = $SyncToken
  watchRoots  = $wowDirs
  installedAt = (Get-Date).ToString('o')
}
[System.IO.File]::WriteAllText((Join-Path $AppDir 'config.json'), ($ConfigObj | ConvertTo-Json -Depth 4), $Utf8NoBom)

$TaskName = 'TURXBankAutoSync'
$Action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -ExecutionPolicy RemoteSigned -File \`"$SyncScriptPath\`""
$Trigger = New-ScheduledTaskTrigger -Daily -At '20:30'
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable
Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description 'TURX Guild Bank (Baganator / TURXBankSync) gunluk otomatik senkronizasyonu' -Force | Out-Null
Write-Host "  + Gorev kaydedildi: $TaskName (Her gun saat 20:30 - PC kapaliysa acilinca telafi eder)" -ForegroundColor Green

Write-Host "[3/3] Ilk senkronizasyon simdi calistiriliyor..." -ForegroundColor Cyan
& $SyncScriptPath -Force

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  KURULUM TAMAMLANDI! ARTIK HICBIR SEY YAPMANA GEREK YOK! " -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Her gun normal sekilde oyuna girip Guild Bank'i acman yeterli;" -ForegroundColor White
Write-Host "Windows Gorev Zamanlayici gunde 1 kez (20:30) yeni veriyi siteye otomatik yukler." -ForegroundColor Yellow
Write-Host "Log dosyasi: $AppDir\\sync.log" -ForegroundColor DarkGray
Write-Host ""
Read-Host "Pencereyi kapatmak icin Enter'a basin"
`
}

