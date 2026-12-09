-- TURX Bank Sync v1.0.0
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
  str = str:gsub("\\", "\\\\")
  str = str:gsub('"', '\\"')
  str = str:gsub("\n", "\\n")
  str = str:gsub("\r", "\\r")
  str = str:gsub("\t", "\\t")
  str = str:gsub("[%z\1-\31]", "")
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
  local slug = texture:match("([^\\/]+)$")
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

  TURXBankSyncDB.version = "1.0.0"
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
        bgFile = "Interface\\DialogFrame\\UI-DialogBox-Background",
        edgeFile = "Interface\\DialogFrame\\UI-DialogBox-Border",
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
