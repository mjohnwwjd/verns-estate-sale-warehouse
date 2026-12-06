const STORAGE_KEY = "vernsWebsiteStateV1";
const CUSTOMER_DATABASE_NAME = "vernsEmployeeCustomersV1";
const CUSTOMER_DATABASE_STORE = "workflow";
const CUSTOMER_DATABASE_RECORD_KEY = "potentialCustomers";
const CUSTOMER_RECOVERY_BACKUP_KEY = "vernsPotentialCustomersRecoveryV1";
const EMPLOYEE_SESSION_KEY = "vernsEmployeeUnlocked";
const EMPLOYEE_PROFILE_KEY = "vernsEmployeeProfile";
const STAFF_NAME_KEY = "vernsStaffName";
const MANAGER_SESSION_KEY = "vernsManagerUnlocked";
const EARLY_ENTRY_ROSTER_REFRESH_MS = 60 * 1000;
const PASSCODE = "3939";
const MANAGER_PASSCODE = PASSCODE;
const MANAGER_USERNAMES = new Set(["mike", "vern"]);
const STAFF_ACCOUNT_LABELS = {
  mike: "Mike",
  vern: "Vern"
};
const STALE_FACEBOOK_URL_PATTERNS = [
  /facebook\.com\/people\/Quick-Flip/i,
  /facebook\.com\/p\/Quick-Flip/i,
  /61590076124139/
];
const DEFAULT_ESTATE_COMPANY_URL = "https://www.estatesales.net/companies/MI/Muskegon/49441/16076";
const DEFAULT_ESTATE_SALE_URL = "";
const ENDED_POPUP_SALE_URL = "https://www.estatesales.net/MI/Muskegon/49442/4940091";
const ENDED_MONA_LAKE_SALE_URL = "https://www.estatesales.net/MI/Norton-Shores/49441/4958901";
const SALE_IMAGE_ASSIGNMENT_VERSION = "2026-05-31-horse-and-pop-up-tent";
const DEMO_CONTENT_VERSION = "2026-10-04-october-sales";
const CONTACT_INFO_VERSION = "2026-06-05-hero-facts";
const SALE_IMAGE_ASSIGNMENTS = {
  "estate-sale-spring-lake-4932078": "assets/img/sale-spring-lake-horse.jpeg",
  "estate-sale-muskegon-popup-4940091": "assets/img/sale-muskegon-pop-up-tent.jpeg"
};
const PHOTO_CATEGORY_FILTERS = [
  { value: "all", label: "All", icon: "A", keywords: [] },
  { value: "furniture", label: "Furniture", icon: "F", keywords: ["furniture", "dresser", "chair", "table", "cabinet", "desk", "sofa", "couch", "shelf", "shelves"] },
  { value: "lamps", label: "Lamps", icon: "lamp", keywords: ["lamp", "lamps", "light", "lighting", "shade", "brass"] },
  { value: "tools", label: "Tools", icon: "wrench", keywords: ["tool", "tools", "drill", "saw", "wrench", "garage", "hardware", "clamp"] },
  { value: "glassware", label: "Glassware", icon: "G", keywords: ["glass", "glassware", "vase", "crystal", "bowl", "amber", "china"] },
  { value: "housewares", label: "Housewares", icon: "H", keywords: ["housewares", "dish", "dishes", "kitchen", "pan", "cookware", "bowl", "utensil"] },
  { value: "appliances", label: "Appliances", icon: "AP", keywords: ["appliance", "appliances", "refrigerator", "freezer", "washer", "dryer", "microwave"] },
  { value: "homegoods", label: "Home Goods", icon: "HG", keywords: ["decor", "home", "homegoods", "basket", "frame", "art", "mirror", "vintage decor"] },
  { value: "clothing", label: "Clothing", icon: "C", keywords: ["clothing", "clothes", "shirt", "jacket", "linen", "linens", "coat", "shoe"] },
  { value: "books", label: "Books", icon: "B", keywords: ["book", "books", "media", "record", "vinyl", "dvd", "cd"] },
  { value: "exercise", label: "Exercise", icon: "EX", keywords: ["exercise", "fitness", "weights", "bike", "treadmill", "workout"] },
  { value: "medical", label: "Medical / Mobility", icon: "+", keywords: ["medical", "walker", "cane", "wheelchair", "health", "mobility"] },
  { value: "kids", label: "Kids / Toys", icon: "K", keywords: ["kids", "kid", "toy", "toys", "crib", "baby", "child", "children"] },
  { value: "electronics", label: "Electronics", icon: "EL", keywords: ["electronics", "radio", "tv", "stereo", "speaker", "camera", "tested"] },
  { value: "clocks", label: "Clocks", icon: "CL", keywords: ["clock", "clocks", "watch", "timepiece"] },
  { value: "sporting", label: "Sporting Goods", icon: "SP", keywords: ["sport", "sporting", "golf", "bike", "fishing", "camping", "ball"] },
  { value: "seasonal", label: "Seasonal", icon: "SN", keywords: ["seasonal", "holiday", "christmas", "halloween", "patio", "summer", "winter"] },
  { value: "auto", label: "Auto", icon: "AU", keywords: ["auto", "car", "truck", "automotive", "garage", "tire"] },
  { value: "collectibles", label: "Collectibles", icon: "*", keywords: ["collectible", "collectibles", "vintage", "brass", "figurine", "antique", "estate"] },
  { value: "scratch-dent", label: "Clearance", icon: "TAG", keywords: ["clearance", "yellow", "markdown", "scratch", "dent", "as-is", "repair", "project", "needs work"] }
];
const POPULAR_PHOTO_FILTERS = ["furniture", "glassware", "tools", "clocks", "sporting"];
const PUBLIC_GALLERY_ALL_LIMIT = 3;
const DEPRECATED_PHOTO_ITEM_IDS = new Set([
  "starter-photo-clearance-1",
  "starter-photo-gallery-1",
  "starter-photo-special-1",
  "starter-photo-featured-1",
  "starter-photo-gallery-2",
  "today-2026-06-03-img-4163",
  "today-2026-06-03-img-4164",
  "today-2026-06-03-img-4165"
]);
const DEPRECATED_ESTATE_SALE_IDS = new Set([
  "estate-sale-spring-lake-packed-4982283"
]);

let state = loadState();
let marketplaceFilter = "all";
let publicGalleryFilter = "all";
let photoCategoriesExpanded = false;
let clearanceShelfOpen = false;
let pricingPhotoDataUrl = "";
let pricingAiSuggestion = null;
let pricingScanTimer = null;
let selectedManagerEmployee = "";
let selectedPotentialCustomerId = "";
let potentialCustomerSearch = "";
let potentialCustomerStatusFilter = "all";
let potentialCustomerSort = "meeting";
let justSavedPotentialCustomerId = "";
let customerDatabaseReady = false;
let customerRecoveryComplete = false;
let sharedCustomerWorkspace = null;
let sharedCustomerWorkspaceMode = "local";
let sharedCustomerSyncTimer = null;
let localCustomerRecordsForMigration = [];
let sharedWorkspaceWasConnected = false;
let passwordRecoveryReturnPending = false;
let lastSalesSyncStatus = "";
let earlyEntryRosterLastSync = "";
let earlyEntryRosterTimer = null;
let deferredInstallPrompt = null;
let customerDatabasePromise = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

init();

function init() {
  prepareStartupScroll();
  applyVisualVariants();
  populateCategorySelects();
  bindPublicControls();
  bindAppInstall();
  bindEmployeeAccess();
  bindPasswordRecovery();
  bindEmployeeTabs();
  bindPricingTool();
  bindMarketplaceTool();
  bindEarlyEntryTool();
  bindDashboardTool();
  bindPotentialCustomerTool();
  bindCalendarTool();
  bindContentTool();
  bindImportExport();
  renderAll();
  hydratePotentialCustomersFromDatabase().then(initializeSharedCustomerWorkspace);
  registerServiceWorker();
  settleHashScroll();
  window.addEventListener("load", settleHashScroll, { once: true });
  maybeRefreshAuthorizedSales();

  if (location.hash === "#employee") {
    openLogin();
  }

  if (sessionStorage.getItem(EMPLOYEE_SESSION_KEY) === "yes" && location.hash === "#employee") {
    openEmployeePanel();
  }
}

function prepareStartupScroll() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const hash = decodeURIComponent(location.hash || "");
  if (hasPasswordRecoveryAuthParams()) {
    window.scrollTo({ top: 0 });
    return;
  }
  if (hash && hash !== "#home" && hash !== "#top" && hash !== "#employee") {
    history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0 });
    return;
  }

  if (!hash || hash === "#home" || hash === "#top") {
    window.scrollTo({ top: 0 });
  }
}

function hasPasswordRecoveryAuthParams() {
  const hashParams = new URLSearchParams(String(location.hash || "").replace(/^#/, ""));
  const queryParams = new URLSearchParams(location.search);
  return hashParams.get("type") === "recovery"
    || queryParams.get("type") === "recovery"
    || (hashParams.has("access_token") && hashParams.has("refresh_token"));
}

function applyVisualVariants() {
  const params = new URLSearchParams(window.location.search);
  const requested = (params.get("band") || params.get("yellowBands") || "").toLowerCase();
  const version = (params.get("v") || "").toLowerCase();
  const useTightBands = requested === "tight" || version.includes("thin-yellow-bands-2");
  document.documentElement.dataset.yellowBandVariant = useTightBands ? "tight" : "balanced";
}

function loadState() {
  const starter = clone(window.VERNS_STARTER_DATA);
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return starter;
    return normalizeState({ ...starter, ...saved });
  } catch {
    return starter;
  }
}

function normalizeState(nextState) {
  const starter = window.VERNS_STARTER_DATA;
  const rawSettings = nextState.settings || {};
  const settings = { ...starter.settings, ...rawSettings };
  settings.estateSalesWorkflow = normalizeEstateSalesWorkflow(
    rawSettings.estateSalesWorkflow,
    starter.settings.estateSalesWorkflow
  );
  if (isStaleFacebookUrl(settings.facebookUrl)) {
    settings.facebookUrl = starter.settings.facebookUrl;
  }
  if (rawSettings.contactInfoVersion !== CONTACT_INFO_VERSION) {
    settings.address = isOldAddress(rawSettings.address) ? starter.settings.address : settings.address;
    settings.phone = isOldPlaceholder(rawSettings.phone) ? starter.settings.phone : settings.phone;
    settings.email = isOldPlaceholder(rawSettings.email) ? starter.settings.email : settings.email;
    settings.facebookUrl = isStaleFacebookUrl(rawSettings.facebookUrl)
      ? starter.settings.facebookUrl
      : rawSettings.facebookUrl || starter.settings.facebookUrl;
    settings.hours = isOldHours(rawSettings.hours) ? starter.settings.hours : settings.hours;
    settings.shortHours = isOldShortHours(rawSettings.shortHours) ? starter.settings.shortHours : settings.shortHours;
    settings.location = isOldLocation(rawSettings.location) ? starter.settings.location : settings.location;
    settings.contactInfoVersion = CONTACT_INFO_VERSION;
  }
  let featured = Array.isArray(nextState.featured) ? nextState.featured : starter.featured;
  let specials = Array.isArray(nextState.specials) ? nextState.specials : starter.specials;
  let photoItems = removeDeprecatedPhotoItems(Array.isArray(nextState.photoItems) ? nextState.photoItems : starter.photoItems);
  let estateSales = removeDeprecatedEstateSales(
    mergeStarterSaleImages(Array.isArray(nextState.estateSales) ? nextState.estateSales : starter.estateSales, starter.estateSales)
  );
  if (rawSettings.saleImageAssignmentVersion !== SALE_IMAGE_ASSIGNMENT_VERSION) {
    estateSales = applySaleImageAssignments(estateSales);
    settings.saleImageAssignmentVersion = SALE_IMAGE_ASSIGNMENT_VERSION;
  }
  if (rawSettings.demoContentVersion !== DEMO_CONTENT_VERSION) {
    featured = mergeSeedById(featured, starter.featured);
    specials = mergeSeedById(specials, starter.specials);
    estateSales = removeDeprecatedEstateSales(mergeStarterEstateSales(estateSales, starter.estateSales));
    photoItems = mergeSeedById(photoItems, starter.photoItems);
    photoItems = removeDeprecatedPhotoItems(photoItems);
    if (!getLiveEstateSaleUrl(rawSettings.saleUrl) || isEndedPopUpSaleUrl(rawSettings.saleUrl) || isInactiveStarterSaleUrl(rawSettings.saleUrl, starter.estateSales)) {
      settings.saleUrl = starter.settings.saleUrl || DEFAULT_ESTATE_SALE_URL;
    }
    settings.demoContentVersion = DEMO_CONTENT_VERSION;
  }
  if (isInactiveStarterSaleUrl(settings.saleUrl, starter.estateSales)) {
    settings.saleUrl = starter.settings.saleUrl || DEFAULT_ESTATE_SALE_URL;
  }
  estateSales = removeDeprecatedEstateSales(mergeStarterEstateSales(estateSales, starter.estateSales));

  return {
    settings,
    featured,
    specials,
    estateSales,
    photoItems,
    pricedItems: Array.isArray(nextState.pricedItems) ? nextState.pricedItems : [],
    marketplace: Array.isArray(nextState.marketplace) ? nextState.marketplace : [],
    potentialCustomers: Array.isArray(nextState.potentialCustomers)
      ? nextState.potentialCustomers.map(normalizePotentialCustomerRecord)
      : [],
    earlyEntryRoster: Array.isArray(nextState.earlyEntryRoster) ? nextState.earlyEntryRoster : [],
    timeoff: Array.isArray(nextState.timeoff) ? nextState.timeoff : [],
    calendarEvents: Array.isArray(nextState.calendarEvents) ? nextState.calendarEvents : starter.calendarEvents
  };
}

function removeDeprecatedPhotoItems(items) {
  return items.filter((item) => !DEPRECATED_PHOTO_ITEM_IDS.has(item.id));
}

function removeDeprecatedEstateSales(items) {
  return items.filter((item) => !DEPRECATED_ESTATE_SALE_IDS.has(item.id));
}

function isStaleFacebookUrl(value) {
  return STALE_FACEBOOK_URL_PATTERNS.some((pattern) => pattern.test(String(value || "")));
}

function isOldPlaceholder(value) {
  return !value || /placeholder|hello@example|\(000\)/i.test(String(value));
}

function isOldAddress(value) {
  return isOldPlaceholder(value) || /Muskegon/i.test(String(value || ""));
}

function isOldHours(value) {
  return !value
    || value === "Thu-Sat 10 AM-5 PM"
    || value === "Tuesday-Saturday, 10 AM-5 PM"
    || value === "Thursday-Saturday, 10 AM-5 PM"
    || value === "Tue-Fri 10 AM-4 PM; Sat 9 AM-4 PM; Sun-Mon Closed"
    || value === "Mon-Fri 10 AM-4 PM; Sat 9 AM-4 PM; Sun Closed";
}

function isOldShortHours(value) {
  return !value
    || value === "Daily 9-5"
    || value === "Thu-Sat 10-5"
    || value === "Tue-Fri 10-4; Sat 9-4"
    || value === "Tue-Fri 10 AM-4 PM; Sat 9 AM-4 PM; Sun-Mon Closed"
    || value === "Mon-Fri 10-4; Sat 9-4";
}

function isOldLocation(value) {
  const clean = String(value || "").trim();
  return !clean || clean === "Muskegon area" || clean === "Muskegon, MI";
}

function applySaleImageAssignments(sales) {
  return sales.map((sale) => ({
    ...sale,
    image: SALE_IMAGE_ASSIGNMENTS[sale.id] || sale.image || ""
  }));
}

function mergeSeedById(existingItems, seedItems) {
  const seedIds = new Set((seedItems || []).map((item) => item.id));
  const customItems = (existingItems || []).filter((item) => !seedIds.has(item.id));
  return [...(seedItems || []), ...customItems];
}

function mergeStarterEstateSales(existingSales, starterSales) {
  const starterIds = new Set((starterSales || []).map((sale) => sale.id));
  const starterUrls = new Set((starterSales || []).map((sale) => normalizeUrlForCompare(sale.url)).filter(Boolean));
  const customSales = (existingSales || []).filter((sale) => (
    !starterIds.has(sale.id)
    && !starterUrls.has(normalizeUrlForCompare(sale.url))
  ));
  return [...(starterSales || []), ...customSales];
}

function mergeStarterSaleImages(sales, starterSales) {
  const starterImages = new Map((starterSales || []).map((sale) => [sale.id, sale.image || ""]));
  return sales.map((sale) => ({
    ...sale,
    image: sale.image || starterImages.get(sale.id) || ""
  }));
}

function normalizeEstateSalesWorkflow(rawWorkflow = {}, starterWorkflow = {}) {
  const workflow = {
    ...(starterWorkflow || {}),
    ...(rawWorkflow && typeof rawWorkflow === "object" ? rawWorkflow : {})
  };
  const rawEstateSalesUrl = String(workflow.estateSalesUrl || "").trim();
  const saleWizardUrl = String(workflow.saleWizardUrl || (isSaleWizardPicturesUrl(rawEstateSalesUrl) ? rawEstateSalesUrl : "")).trim();
  const liveSaleUrl = String(workflow.liveSaleUrl || (rawEstateSalesUrl && !isSaleWizardPicturesUrl(rawEstateSalesUrl) ? rawEstateSalesUrl : "")).trim();
  const saleStatus = workflow.saleStatus === "live" ? "live" : "not-live";
  const activeEstateSalesUrl = saleStatus === "live" && liveSaleUrl ? liveSaleUrl : saleWizardUrl || liveSaleUrl || rawEstateSalesUrl;
  const saleId = String(
    workflow.saleId
    || estateSalesNumericIdFromUrl(saleWizardUrl)
    || estateSalesNumericIdFromUrl(liveSaleUrl)
    || estateSalesNumericIdFromUrl(rawEstateSalesUrl)
    || ""
  ).trim();
  const categoryCode = String(workflow.lightspeedCategoryCode || "").trim().toUpperCase();
  const categoryName = String(workflow.lightspeedCategoryName || "").trim();
  const saleTitle = String(workflow.saleTitle || (saleId ? `Estate sale ${saleId}` : "Current estate sale")).trim();
  return {
    saleTitle,
    estateSalesUrl: activeEstateSalesUrl,
    saleWizardUrl,
    liveSaleUrl,
    saleStatus,
    saleId,
    lightspeedCategoryCode: categoryCode,
    lightspeedCategoryName: categoryName,
    lightspeedCategoryId: String(workflow.lightspeedCategoryId || "").trim(),
    minQoh: wholeNumber(workflow.minQoh, 1, 0),
    requireImages: workflow.requireImages !== false,
    requirePrice: workflow.requirePrice !== false,
    outputSlug: workflow.outputSlug || workflowOutputSlug(saleId, categoryCode || categoryName),
    lastUpdated: String(workflow.lastUpdated || "").trim()
  };
}

function saveState() {
  if (isSharedCustomerWorkspaceConnected()) {
    const snapshot = { ...state, potentialCustomers: [] };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      queueSharedPotentialCustomerSync();
      return true;
    } catch (error) {
      console.error("Could not save Vern's non-customer browser data.", error);
      return false;
    }
  }
  const recoveryBackupSaved = customerDatabaseReady ? saveCustomerRecoveryBackup() : false;
  const snapshot = customerDatabaseReady && recoveryBackupSaved ? { ...state, potentialCustomers: [] } : state;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    if (customerDatabaseReady) persistPotentialCustomersToDatabase().catch(() => {});
    return true;
  } catch (error) {
    console.error("Could not save Vern's employee data.", error);
    return false;
  }
}

function isSharedCustomerWorkspaceConnected() {
  return sharedCustomerWorkspaceMode === "connected" && Boolean(sharedCustomerWorkspace?.user);
}

function queueSharedPotentialCustomerSync() {
  window.clearTimeout(sharedCustomerSyncTimer);
  sharedCustomerSyncTimer = window.setTimeout(async () => {
    if (!isSharedCustomerWorkspaceConnected()) return;
    try {
      await sharedCustomerWorkspace.upsertCustomers(state.potentialCustomers);
      setSharedWorkspaceStatus("Shared customer changes saved.", "success");
    } catch (error) {
      setSharedWorkspaceStatus(`Shared save failed: ${error.message}`, "error");
    }
  }, 350);
}

function openCustomerDatabase() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("This browser does not support IndexedDB."));
  if (customerDatabasePromise) return customerDatabasePromise;
  customerDatabasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(CUSTOMER_DATABASE_NAME, 1);
    request.addEventListener("upgradeneeded", () => {
      if (!request.result.objectStoreNames.contains(CUSTOMER_DATABASE_STORE)) {
        request.result.createObjectStore(CUSTOMER_DATABASE_STORE);
      }
    });
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error || new Error("Customer database could not be opened.")));
  });
  return customerDatabasePromise;
}

async function persistPotentialCustomersToDatabase() {
  const records = state.potentialCustomers.map((record) => ({ ...record }));
  const database = await openCustomerDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(CUSTOMER_DATABASE_STORE, "readwrite");
    transaction.objectStore(CUSTOMER_DATABASE_STORE).put(records, CUSTOMER_DATABASE_RECORD_KEY);
    transaction.addEventListener("complete", resolve);
    transaction.addEventListener("abort", () => reject(transaction.error || new Error("Customer save was interrupted.")));
    transaction.addEventListener("error", () => reject(transaction.error || new Error("Customer save failed.")));
  });
}

async function hydratePotentialCustomersFromDatabase() {
  setCustomerRecoveryStatus("Checking this browser for previously saved customers…");
  try {
    const database = await openCustomerDatabase();
    const storedRecords = await new Promise((resolve, reject) => {
      const transaction = database.transaction(CUSTOMER_DATABASE_STORE, "readonly");
      const request = transaction.objectStore(CUSTOMER_DATABASE_STORE).get(CUSTOMER_DATABASE_RECORD_KEY);
      request.addEventListener("success", () => resolve(Array.isArray(request.result) ? request.result : []));
      request.addEventListener("error", () => reject(request.error || new Error("Saved customers could not be loaded.")));
    });
    const recoverySources = readPotentialCustomerRecoverySources();
    state.potentialCustomers = mergePotentialCustomerRecords([storedRecords, ...recoverySources]);
    customerDatabaseReady = true;
    await persistPotentialCustomersToDatabase();
    saveState();
    customerRecoveryComplete = true;
    renderPotentialCustomers();
    setCustomerRecoveryStatus(
      state.potentialCustomers.length
        ? `Recovered and loaded ${state.potentialCustomers.length} saved ${state.potentialCustomers.length === 1 ? "customer" : "customers"} on this browser.`
        : "Recovery check complete. No customer records were found on this browser.",
      "success"
    );
  } catch (error) {
    console.error("Customer database is unavailable; using browser storage fallback.", error);
    state.potentialCustomers = mergePotentialCustomerRecords(readPotentialCustomerRecoverySources());
    customerRecoveryComplete = true;
    renderPotentialCustomers();
    setCustomerRecoveryStatus(
      state.potentialCustomers.length
        ? `Recovered ${state.potentialCustomers.length} ${state.potentialCustomers.length === 1 ? "customer" : "customers"} from browser backup. IndexedDB is unavailable, so export a customer backup now.`
        : "Customer recovery could not access this browser's database. Try Export data from the browser where the record was originally saved.",
      state.potentialCustomers.length ? "success" : "error"
    );
  }
}

function readPotentialCustomerRecoverySources() {
  const sources = [state.potentialCustomers];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (!key) continue;
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(parsed?.potentialCustomers)) sources.push(parsed.potentialCustomers);
      if (Array.isArray(parsed?.records) && /customer/i.test(String(parsed?.type || key))) sources.push(parsed.records);
    } catch {
      // Non-JSON browser-storage entries are unrelated.
    }
  }
  return sources;
}

function mergePotentialCustomerRecords(collections) {
  const migration = window.VERNS_CUSTOMER_MIGRATION;
  if (!migration?.mergeRecords) {
    return collections.flat().filter((record) => record && typeof record === "object").map(normalizePotentialCustomerRecord);
  }
  return migration.mergeRecords(collections, normalizePotentialCustomerRecord);
}

function saveCustomerRecoveryBackup() {
  try {
    localStorage.setItem(CUSTOMER_RECOVERY_BACKUP_KEY, JSON.stringify({
      type: "verns-potential-customer-recovery",
      savedAt: new Date().toISOString(),
      potentialCustomers: state.potentialCustomers
    }));
    return true;
  } catch (error) {
    console.error("Could not update customer recovery backup.", error);
    return false;
  }
}

function setCustomerRecoveryStatus(message, stateName = "") {
  const status = $("[data-customer-recovery-status]");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("is-success", stateName === "success");
  status.classList.toggle("is-error", stateName === "error");
}

async function initializeSharedCustomerWorkspace() {
  localCustomerRecordsForMigration = mergePotentialCustomerRecords([state.potentialCustomers]);
  const factory = window.VERNS_SUPABASE;
  if (!factory?.createWorkspace) {
    sharedCustomerWorkspaceMode = "local";
    renderSharedCustomerWorkspace({
      mode: "error",
      message: "Shared-workspace code is unavailable. Customer records remain local."
    });
    return;
  }
  sharedCustomerWorkspace = factory.createWorkspace(
    window.VERNS_SUPABASE_CONFIG || {},
    handleSharedCustomerWorkspaceState
  );
  await sharedCustomerWorkspace.initialize();
}

function handleSharedCustomerWorkspaceState(workspaceState) {
  const wasConnected = sharedCustomerWorkspaceMode === "connected";
  sharedCustomerWorkspaceMode = workspaceState.mode === "connected"
    ? "connected"
    : workspaceState.mode === "password-recovery"
      ? "password-recovery"
    : workspaceState.mode === "signed-out"
      ? "signed-out"
      : workspaceState.mode === "connecting"
        ? "connecting"
        : workspaceState.mode === "error"
          ? "error"
          : "local";
  renderSharedCustomerWorkspace(workspaceState);
  if (sharedCustomerWorkspaceMode === "password-recovery") openPasswordRecoveryModal();
  if (sharedCustomerWorkspaceMode === "connected") {
    sharedWorkspaceWasConnected = true;
    loadSharedPotentialCustomers();
  } else if (wasConnected || (sharedWorkspaceWasConnected && sharedCustomerWorkspaceMode === "signed-out")) {
    state.potentialCustomers = mergePotentialCustomerRecords([localCustomerRecordsForMigration]);
    selectedPotentialCustomerId = "";
    renderPotentialCustomers();
  }
}

function renderSharedCustomerWorkspace(workspaceState = {}) {
  const mode = sharedCustomerWorkspaceMode;
  const connected = mode === "connected";
  const recovering = mode === "password-recovery";
  const configured = mode !== "local";
  const title = $("[data-shared-workspace-title]");
  const description = $("[data-shared-workspace-description]");
  const badge = $("[data-shared-workspace-badge]");
  const login = $("[data-shared-workspace-login]");
  const actions = $("[data-shared-workspace-actions]");
  const migration = $("[data-shared-workspace-migration]");
  const user = $("[data-shared-workspace-user]");
  const count = $("[data-local-migration-count]");
  const phaseBadge = $(".workflow-phase-badge");

  if (title) {
    title.textContent = connected
      ? "Connected Shared Workspace mode"
      : recovering
        ? "Password recovery in progress"
      : configured
        ? "Supabase configured"
        : "Local Preview mode";
  }
  if (description) {
    description.textContent = connected
      ? "Potential Customers are loaded from the authenticated Supabase workspace and shared across approved employee devices."
      : recovering
        ? "Create a new password before returning to the employee shared-workspace sign-in."
      : configured
        ? "Supabase is configured, but an approved employee must sign in before any shared customer data is loaded."
        : "Supabase is not configured. Potential Customers are saved only in this browser.";
  }
  if (badge) {
    badge.textContent = connected
      ? "Shared & Connected"
      : recovering
        ? "Password Reset"
      : mode === "error"
        ? "Connection Error"
        : configured
          ? "Sign-in Required"
          : "Local Preview";
    badge.classList.toggle("is-local", !connected && !configured && mode !== "error");
    badge.classList.toggle("is-connected", connected);
    badge.classList.toggle("is-error", mode === "error");
  }
  if (phaseBadge) {
    phaseBadge.textContent = connected
      ? "Phase 1 · Shared workspace"
      : recovering
        ? "Phase 1 · Password recovery"
      : configured
        ? "Phase 1 · Shared sign-in required"
        : "Phase 1 · On this device";
  }
  if (login) login.hidden = mode !== "signed-out";
  if (actions) actions.hidden = !connected;
  if (migration) migration.hidden = !connected;
  if (user) user.textContent = connected ? `Signed in as ${workspaceState.user?.email || sharedCustomerWorkspace?.user?.email || "approved employee"}` : "";
  if (count) {
    count.textContent = `${localCustomerRecordsForMigration.length} local ${localCustomerRecordsForMigration.length === 1 ? "record" : "records"}`;
  }
  setSharedWorkspaceStatus(workspaceState.message || (
    connected ? "Loading shared customers…" : "Local backup and recovery remain available."
  ), mode === "error" ? "error" : connected ? "success" : "");
}

function bindPasswordRecovery() {
  const form = $("[data-password-recovery-form]");
  const continueButton = $("[data-password-recovery-continue]");
  form?.addEventListener("submit", submitPasswordRecovery);
  continueButton?.addEventListener("click", continueFromPasswordRecovery);
}

function openPasswordRecoveryModal() {
  const modal = $("[data-password-recovery-modal]");
  if (!modal) return;
  $("[data-login-modal]").hidden = true;
  $("[data-employee-panel]").hidden = true;
  document.body.classList.remove("employee-open");
  modal.hidden = false;
  document.body.classList.add("modal-open");
  setTimeout(() => $("#recovery-new-password")?.focus(), 0);
}

async function submitPasswordRecovery(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const message = $("[data-password-recovery-message]");
  const submit = $("button[type='submit']", form);
  const password = String(form.elements.password.value || "");
  const confirmation = String(form.elements.confirmPassword.value || "");
  if (password.length < 8) {
    message.textContent = "Use at least 8 characters for the new password.";
    return;
  }
  if (password !== confirmation) {
    message.textContent = "The two password entries do not match.";
    return;
  }
  if (submit) submit.disabled = true;
  message.textContent = "Saving the new password…";
  try {
    await sharedCustomerWorkspace.updatePassword(password);
    form.reset();
    Array.from(form.elements).forEach((control) => {
      control.disabled = true;
    });
    cleanPasswordRecoveryUrl();
    message.textContent = "Password updated successfully. Continue and sign in with the new password.";
    $("[data-password-recovery-continue]").hidden = false;
  } catch (error) {
    message.textContent = `Password update failed: ${error.message}`;
    if (submit) submit.disabled = false;
  }
}

function cleanPasswordRecoveryUrl() {
  const cleanUrl = new URL(window.location.href);
  ["code", "token", "token_hash", "type", "access_token", "refresh_token", "expires_at", "expires_in"].forEach((key) => {
    cleanUrl.searchParams.delete(key);
  });
  cleanUrl.hash = "";
  history.replaceState(null, "", `${cleanUrl.pathname}${cleanUrl.search}`);
}

function continueFromPasswordRecovery() {
  const modal = $("[data-password-recovery-modal]");
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  passwordRecoveryReturnPending = true;
  if (sessionStorage.getItem(EMPLOYEE_SESSION_KEY) === "yes") {
    passwordRecoveryReturnPending = false;
    openEmployeePanel({ tab: "customers" });
    return;
  }
  history.replaceState(null, "", `${location.pathname}${location.search}#employee`);
  openLogin();
}

function setSharedWorkspaceStatus(message, stateName = "") {
  const status = $("[data-shared-workspace-status]");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("is-success", stateName === "success");
  status.classList.toggle("is-error", stateName === "error");
}

async function loadSharedPotentialCustomers() {
  if (!isSharedCustomerWorkspaceConnected()) return;
  setSharedWorkspaceStatus("Loading authenticated shared customers…");
  try {
    const records = await sharedCustomerWorkspace.listCustomers();
    state.potentialCustomers = mergePotentialCustomerRecords([records]);
    selectedPotentialCustomerId = "";
    customerRecoveryComplete = true;
    renderPotentialCustomers();
    setSharedWorkspaceStatus(
      `Connected shared workspace loaded ${records.length} ${records.length === 1 ? "customer" : "customers"}.`,
      "success"
    );
  } catch (error) {
    setSharedWorkspaceStatus(`Shared customer load failed: ${error.message}`, "error");
  }
}

async function signInSharedCustomerWorkspace(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = $("button[type='submit']", form);
  if (!sharedCustomerWorkspace) return;
  if (submit) submit.disabled = true;
  setSharedWorkspaceStatus("Signing in…");
  try {
    await sharedCustomerWorkspace.signIn(form.elements.email.value, form.elements.password.value);
    form.reset();
  } catch (error) {
    setSharedWorkspaceStatus(`Employee sign-in failed: ${error.message}`, "error");
  } finally {
    if (submit) submit.disabled = false;
  }
}

async function signOutSharedCustomerWorkspace() {
  try {
    await sharedCustomerWorkspace?.signOut();
  } catch (error) {
    setSharedWorkspaceStatus(`Sign-out failed: ${error.message}`, "error");
  }
}

async function uploadLocalCustomersToSharedWorkspace() {
  if (!isSharedCustomerWorkspaceConnected() || !localCustomerRecordsForMigration.length) {
    setSharedWorkspaceStatus("There are no local customer records ready to upload.");
    return;
  }
  const count = localCustomerRecordsForMigration.length;
  if (!confirm(`Upload ${count} local customer ${count === 1 ? "record" : "records"} into the authenticated shared workspace? Existing matching records will be updated, and the local backup will not be deleted.`)) return;
  const button = $("[data-local-migration-upload]");
  if (button) button.disabled = true;
  setSharedWorkspaceStatus(`Uploading ${count} local ${count === 1 ? "record" : "records"}…`);
  try {
    await sharedCustomerWorkspace.upsertCustomers(localCustomerRecordsForMigration);
    await loadSharedPotentialCustomers();
    setSharedWorkspaceStatus(
      `Uploaded ${count} local ${count === 1 ? "record" : "records"} without deleting the local recovery copy.`,
      "success"
    );
  } catch (error) {
    setSharedWorkspaceStatus(`Local-record upload failed: ${error.message}`, "error");
  } finally {
    if (button) button.disabled = false;
  }
}

function renderAll() {
  syncSignedInEmployeeToUi();
  renderSettings();
  renderEstateSales();
  renderClearance();
  renderPublicGallery();
  renderPricingTable();
  renderPricedItemSelect();
  renderMarketplaceList();
  renderPotentialCustomers();
  renderEarlyEntryRoster();
  renderDashboard();
  renderCalendarEvents();
  renderContentLists();
  renderPricingSettings();
  syncSignedInEmployeeToUi();
}

function bindPublicControls() {
  window.addEventListener("hashchange", settleHashScroll);
  document.addEventListener("click", handleHashLinkClick);
  $$("[data-clearance-jump]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      jumpToClearanceGate();
    });
  });
  $$("[data-clearance-toggle]").forEach((button) => button.addEventListener("click", () => toggleClearanceShelf()));
  $$("[data-clearance-hide]").forEach((button) => button.addEventListener("click", () => closeClearanceShelf({ scroll: true })));
}

function bindAppInstall() {
  const installButton = $("[data-install-app]");
  if (!installButton) return;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    showInstallButton();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installButton.hidden = true;
    showInstallStatus("Vern's app shortcut is installed.");
  });

  if (!isStandaloneApp()) showInstallButton();

  installButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice.catch(() => null);
      deferredInstallPrompt = null;
      return;
    }
    showInstallStatus("On iPhone: Share > Add to Home Screen. On Android: menu > Add to Home screen.");
  });
}

function showInstallButton() {
  const installButton = $("[data-install-app]");
  if (!installButton || isStandaloneApp()) return;
  installButton.hidden = false;
}

function showInstallStatus(message) {
  const status = $("[data-install-status]");
  if (!status) return;
  status.textContent = message;
  status.hidden = false;
}

function isStandaloneApp() {
  return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (!/^https?:$/i.test(location.protocol)) return;
  if (isLocalPreviewHost()) {
    clearLocalPreviewServiceWorkerCaches();
    return;
  }
  if (location.hostname.endsWith(".trycloudflare.com")) return;
  navigator.serviceWorker.register("./service-worker.js").catch(() => {
    // The site still works normally if install/offline support is unavailable.
  });
}

function isLocalPreviewHost() {
  return ["localhost", "127.0.0.1", "::1"].includes(location.hostname);
}

function clearLocalPreviewServiceWorkerCaches() {
  navigator.serviceWorker.getRegistrations()
    .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
    .catch(() => {});
  if ("caches" in window) {
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("verns-estate-sale-warehouse-"))
          .map((key) => caches.delete(key))
      ))
      .catch(() => {});
  }
}

function handleHashLinkClick(event) {
  const link = event.target.closest?.("a[href^='#']");
  if (!link) return;

  const hash = link.getAttribute("href");
  if (!isPageHash(hash) || hash === "#employee") return;

  event.preventDefault();
  if (location.hash === hash) {
    settleHashScroll();
  } else {
    history.pushState(null, "", `${location.pathname}${location.search}${hash}`);
    settleHashScroll();
  }
}

function isPageHash(hash) {
  if (!hash || hash === "#") return false;
  if (hash === "#home" || hash === "#top") return true;
  return !!document.getElementById(hash.slice(1));
}

function setPhotoFilter(value) {
  if (!getPhotoCategory(value)) return;
  publicGalleryFilter = value;
  renderPublicGallery();
  scrollPhotoSectionTop();
}

function scrollPhotoSectionTop() {
  const section = $("#photos");
  const target = section ? $(".section-heading", section) || section : null;
  if (!target) return;
  requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bindEmployeeAccess() {
  window.addEventListener("hashchange", () => {
    if (location.hash === "#employee") openLogin();
  });

  $("[data-employee-trigger]")?.addEventListener("click", () => {
    sessionStorage.removeItem(EMPLOYEE_SESSION_KEY);
    sessionStorage.removeItem(EMPLOYEE_PROFILE_KEY);
    sessionStorage.removeItem(MANAGER_SESSION_KEY);
    if (location.hash !== "#employee") {
      history.pushState(null, "", `${location.pathname}${location.search}#employee`);
    }
    openLogin();
  });

  $("[data-close-login]")?.addEventListener("click", closeLogin);

  $("[data-login-modal]")?.addEventListener("click", (event) => {
    if (event.target.matches("[data-login-modal]")) closeLogin();
  });

  $("[data-login-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const passcode = String(data.passcode || "");
    const profile = employeeProfileFromLogin(data.username);
    if (passcode === PASSCODE) {
      sessionStorage.setItem(EMPLOYEE_SESSION_KEY, "yes");
      sessionStorage.setItem(EMPLOYEE_PROFILE_KEY, JSON.stringify(profile));
      sessionStorage.setItem(MANAGER_SESSION_KEY, profile.manager ? "yes" : "no");
      localStorage.setItem(STAFF_NAME_KEY, profile.name);
      form.reset();
      closeLogin();
      openEmployeePanel({ tab: passwordRecoveryReturnPending ? "customers" : "dashboard" });
      passwordRecoveryReturnPending = false;
    } else {
      $("[data-login-message]").textContent = "Wrong username or passcode.";
    }
  });

  $("[data-logout]")?.addEventListener("click", () => {
    sessionStorage.removeItem(EMPLOYEE_SESSION_KEY);
    sessionStorage.removeItem(EMPLOYEE_PROFILE_KEY);
    sessionStorage.removeItem(MANAGER_SESSION_KEY);
    closeEmployeePanel();
  });

  $$("[data-back-to-site]").forEach((button) => {
    button.addEventListener("click", () => {
      closeLogin();
      closeEmployeePanel();
    });
  });
}

function openLogin() {
  if (sessionStorage.getItem(EMPLOYEE_SESSION_KEY) === "yes") {
    openEmployeePanel({ tab: "dashboard" });
    return;
  }
  const modal = $("[data-login-modal]");
  modal.hidden = false;
  document.body.classList.add("modal-open");
  setTimeout(() => $("#employee-username")?.focus(), 0);
}

function closeLogin() {
  const modal = $("[data-login-modal]");
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  $("[data-login-message]").textContent = "";
}

function openEmployeePanel({ tab = "" } = {}) {
  const panel = $("[data-employee-panel]");
  panel.hidden = false;
  document.body.classList.add("employee-open");
  syncSignedInEmployeeToUi({ force: true });
  renderAll();
  if (tab) setEmployeeTab(tab);
  $("[data-tab-panel].is-active")?.scrollTo({ top: 0 });
}

function closeEmployeePanel() {
  const panel = $("[data-employee-panel]");
  panel.hidden = true;
  document.body.classList.remove("employee-open");
  stopEarlyEntryRosterAutoRefresh();
  if (location.hash === "#employee") {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

function employeeProfileFromLogin(username) {
  const rawName = String(username || "").trim();
  const key = normalizeEmployeeName(rawName);
  const manager = MANAGER_USERNAMES.has(key);
  return {
    username: key,
    name: STAFF_ACCOUNT_LABELS[key] || titleCaseName(rawName || "Employee"),
    manager
  };
}

function currentEmployeeProfile() {
  if (sessionStorage.getItem(EMPLOYEE_SESSION_KEY) !== "yes") return null;
  try {
    const parsed = JSON.parse(sessionStorage.getItem(EMPLOYEE_PROFILE_KEY) || "null");
    if (parsed?.name) return {
      username: parsed.username || normalizeEmployeeName(parsed.name),
      name: parsed.name,
      manager: Boolean(parsed.manager)
    };
  } catch {
    return null;
  }
  const name = localStorage.getItem(STAFF_NAME_KEY) || "Employee";
  return {
    username: normalizeEmployeeName(name),
    name,
    manager: sessionStorage.getItem(MANAGER_SESSION_KEY) === "yes"
  };
}

function currentEmployeeName() {
  return currentEmployeeProfile()?.name || "";
}

function isManagerSignedIn() {
  return Boolean(currentEmployeeProfile()?.manager) || sessionStorage.getItem(MANAGER_SESSION_KEY) === "yes";
}

function syncSignedInEmployeeToUi({ force = false } = {}) {
  const profile = currentEmployeeProfile();
  const signedIn = $("[data-current-staff]");
  if (signedIn) {
    signedIn.hidden = !profile;
    signedIn.textContent = profile ? `Signed in as ${profile.name}${profile.manager ? " · Manager" : ""}` : "";
  }

  $$("[data-manager-only]").forEach((item) => {
    item.hidden = !profile?.manager;
  });

  if (!profile) return;
  const name = profile.name;
  const manager = profile.manager;
  localStorage.setItem(STAFF_NAME_KEY, name);

  const staffNameInput = $("[data-staff-name]");
  if (staffNameInput) {
    if (force || !staffNameInput.value || staffNameInput.value.trim() === staffNameInput.dataset.signedInName) {
      staffNameInput.value = name;
    }
    staffNameInput.dataset.signedInName = name;
    staffNameInput.dataset.previousName = name;
    staffNameInput.readOnly = true;
    staffNameInput.classList.add("is-locked-staff-field");
  }

  $$("[data-employee-panel] input[name='employee']").forEach((input) => {
    if (force || !input.value || input.value.trim() === input.dataset.signedInName || !manager) {
      input.value = name;
    }
    input.dataset.signedInName = name;
    input.readOnly = !manager;
    input.classList.toggle("is-locked-staff-field", !manager);
  });

  if (!manager && ($("[data-tab].is-active")?.dataset.tab === "settings" || $("[data-tab].is-active")?.dataset.tab === "content")) {
    setEmployeeTab("dashboard");
  }
  if (!manager && $("[data-staff-panel].is-active")?.dataset.staffPanel === "manager") {
    setStaffDashboardView("mine");
  }
}

function titleCaseName(value) {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .map((part) => part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : "")
    .join(" ");
}

function settleHashScroll() {
  const hash = decodeURIComponent(location.hash || "");
  if (!hash || hash === "#employee") return;

  const run = () => {
    if (hash === "#home" || hash === "#top") {
      window.scrollTo({ top: 0 });
      return;
    }

    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    scrollTargetBelowHeader(target);
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      run();
    });
  });
  window.setTimeout(run, 250);
  window.setTimeout(run, 800);
}

function scrollTargetBelowHeader(target) {
  const header = $(".site-header");
  const headerStyle = header ? getComputedStyle(header) : null;
  const headerOffset = headerStyle?.position === "sticky" ? header.getBoundingClientRect().height + 24 : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top) });
}

function jumpToClearanceGate() {
  closeClearanceShelf({ scroll: false });
  if (location.hash !== "#last-chance") {
    history.pushState(null, "", `${location.pathname}${location.search}#last-chance`);
  }
  const band = $("#last-chance");
  if (!band) return;
  const run = () => scrollTargetBelowHeader(band);
  requestAnimationFrame(run);
  window.setTimeout(run, 100);
  window.setTimeout(run, 300);
}

function toggleClearanceShelf() {
  if (clearanceShelfOpen) {
    closeClearanceShelf({ scroll: false });
    return;
  }
  openClearanceShelf({ scroll: true });
}

function openClearanceShelf({ scroll = false } = {}) {
  const section = $("[data-clearance-items-section]");
  if (!section) return;
  section.hidden = false;
  clearanceShelfOpen = true;
  updateClearanceToggleState();
  if (!scroll) return;
  scrollClearanceShelfIntoView(section);
}

function closeClearanceShelf({ scroll = false } = {}) {
  const section = $("[data-clearance-items-section]");
  if (!section) return;
  section.hidden = true;
  clearanceShelfOpen = false;
  updateClearanceToggleState();
  if (!scroll) return;
  const band = $("#last-chance");
  if (band) requestAnimationFrame(() => scrollTargetBelowHeader(band));
}

function updateClearanceToggleState() {
  $$("[data-clearance-toggle]").forEach((control) => {
    control.setAttribute("aria-expanded", String(clearanceShelfOpen));
    control.classList.toggle("is-open", clearanceShelfOpen);
  });
}

function scrollClearanceShelfIntoView(section) {
  const target = $(".section-heading", section) || section;
  const run = () => scrollTargetBelowHeader(target);
  requestAnimationFrame(run);
  window.setTimeout(run, 100);
  window.setTimeout(run, 300);
}

function bindEmployeeTabs() {
  $$("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => setEmployeeTab(button.dataset.tab));
  });
}

function setEmployeeTab(tab) {
  if (!tab) return;
  if (!isManagerSignedIn() && ["settings", "content"].includes(tab)) tab = "dashboard";
  $$("[data-tab]").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.tab === tab);
  });
  $$("[data-tab-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.tabPanel === tab);
    if (panel.dataset.tabPanel === tab) panel.scrollTop = 0;
  });
  if (tab === "early-entry") {
    refreshEarlyEntryRoster({ silent: true });
    startEarlyEntryRosterAutoRefresh();
  } else {
    stopEarlyEntryRosterAutoRefresh();
  }
}

function bindPotentialCustomerTool() {
  const form = $("[data-potential-customer-form]");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const saveButton = $("[data-potential-customer-save]");
    const saveStatus = $("[data-potential-customer-save-status]");
    if (saveButton) {
      saveButton.disabled = true;
      saveButton.textContent = "Saving…";
    }
    if (saveStatus) {
      saveStatus.textContent = "";
      saveStatus.classList.remove("is-error");
    }
    const data = Object.fromEntries(new FormData(form));
    const existing = state.potentialCustomers.find((item) => item.id === data.id);
    const saleSiteAddress = saleSiteAddressFromValues({
      street: data.saleSiteStreet,
      line2: data.saleSiteLine2,
      city: data.saleSiteCity,
      state: data.saleSiteState,
      zip: data.saleSiteZip
    });
    const record = {
      ...existing,
      id: existing?.id || createId("potential-customer"),
      firstName: cleanFormValue(data.firstName),
      lastName: cleanFormValue(data.lastName),
      phone: cleanFormValue(data.phone),
      email: cleanFormValue(data.email),
      saleSiteStreet: saleSiteAddress.street,
      saleSiteLine2: saleSiteAddress.line2,
      saleSiteCity: saleSiteAddress.city,
      saleSiteState: saleSiteAddress.state,
      saleSiteZip: saleSiteAddress.zip,
      address: saleSiteAddress.formatted,
      meetingDate: data.meetingDate,
      meetingTime: data.meetingTime,
      notes: cleanFormValue(data.notes),
      specialNotesAgreements: cleanFormValue(data.specialNotesAgreements),
      checkAddressMode: data.checkAddressMode === "different" ? "different" : "same",
      mailingStreet: cleanFormValue(data.mailingStreet),
      mailingLine2: cleanFormValue(data.mailingLine2),
      mailingCity: cleanFormValue(data.mailingCity),
      mailingState: cleanFormValue(data.mailingState).toUpperCase(),
      mailingZip: cleanFormValue(data.mailingZip),
      status: existing?.status || "potential",
      customerCode: existing?.customerCode || "",
      employee: existing?.employee || currentEmployeeName() || "Employee",
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const previousRecords = state.potentialCustomers.slice();
    const previousSelectedId = selectedPotentialCustomerId;
    const existingIndex = state.potentialCustomers.findIndex((item) => item.id === record.id);
    if (existingIndex >= 0) state.potentialCustomers[existingIndex] = record;
    else state.potentialCustomers.unshift(record);
    selectedPotentialCustomerId = record.id;
    justSavedPotentialCustomerId = record.id;
    try {
      let savedRecord = record;
      if (isSharedCustomerWorkspaceConnected()) {
        savedRecord = await sharedCustomerWorkspace.upsertCustomer(record) || record;
        const savedIndex = state.potentialCustomers.findIndex((item) => item.id === record.id);
        if (savedIndex >= 0) state.potentialCustomers[savedIndex] = savedRecord;
        selectedPotentialCustomerId = savedRecord.id;
        justSavedPotentialCustomerId = savedRecord.id;
      } else {
        await persistPotentialCustomersToDatabase();
        customerDatabaseReady = true;
        saveState();
        localCustomerRecordsForMigration = mergePotentialCustomerRecords([state.potentialCustomers]);
      }
      resetPotentialCustomerForm({ keepStatus: true });
      potentialCustomerSearch = "";
      const search = $("[data-potential-customer-search]");
      if (search) search.value = "";
      renderPotentialCustomers();
      if (saveStatus) {
        saveStatus.textContent = isSharedCustomerWorkspaceConnected()
          ? `Saved ${potentialCustomerName(savedRecord)} to the connected shared workspace.`
          : `Saved ${potentialCustomerName(savedRecord)} on this browser. The record is filed under Saved potential customers.`;
      }
      await syncPotentialCustomerMeetingToGoogle(savedRecord, { automatic: true });
      requestAnimationFrame(() => {
        $(`[data-potential-customer-id="${savedRecord.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } catch (error) {
      console.error("Could not save potential customer.", error);
      state.potentialCustomers = previousRecords;
      selectedPotentialCustomerId = previousSelectedId;
      justSavedPotentialCustomerId = "";
      renderPotentialCustomers();
      if (saveStatus) {
        saveStatus.textContent = isSharedCustomerWorkspaceConnected()
          ? `This customer was not saved to the shared workspace: ${error.message}`
          : "This customer could not be saved on this device. Export a backup, then check that private browsing is off and device storage is available.";
        saveStatus.classList.add("is-error");
      }
    } finally {
      if (saveButton) {
        saveButton.disabled = false;
        saveButton.textContent = existing ? "Save customer changes" : "Save potential customer";
      }
    }
  });

  $("[data-potential-customer-clear]")?.addEventListener("click", resetPotentialCustomerForm);
  $("[data-potential-customer-search]")?.addEventListener("input", (event) => {
    potentialCustomerSearch = event.currentTarget.value;
    renderPotentialCustomers();
  });
  $("[data-potential-customer-status-filter]")?.addEventListener("change", (event) => {
    potentialCustomerStatusFilter = event.currentTarget.value;
    renderPotentialCustomers();
  });
  $("[data-potential-customer-sort]")?.addEventListener("change", (event) => {
    potentialCustomerSort = event.currentTarget.value;
    renderPotentialCustomers();
  });
  $("[data-potential-customer-search-clear]")?.addEventListener("click", () => {
    potentialCustomerSearch = "";
    const search = $("[data-potential-customer-search]");
    if (search) {
      search.value = "";
      search.focus();
    }
    renderPotentialCustomers();
  });
  $("[data-customer-backup-export]")?.addEventListener("click", exportPotentialCustomerBackup);
  $("[data-customer-backup-import]")?.addEventListener("change", importPotentialCustomerBackup);
  $("[data-shared-workspace-login]")?.addEventListener("submit", signInSharedCustomerWorkspace);
  $("[data-shared-workspace-signout]")?.addEventListener("click", signOutSharedCustomerWorkspace);
  $("[data-shared-workspace-refresh]")?.addEventListener("click", loadSharedPotentialCustomers);
  $("[data-local-migration-upload]")?.addEventListener("click", uploadLocalCustomersToSharedWorkspace);
  form?.elements?.checkAddressMode?.addEventListener("change", () => {
    toggleMailingAddressFields(form.elements.checkAddressMode, $("[data-intake-mailing-address-fields]"));
  });
  $("[data-customer-training-video]")?.addEventListener("click", launchCustomerTrainingVideo);
  $("[data-customer-calendar-open]")?.addEventListener("click", openVernsGoogleCalendar);
  $("[data-customer-calendar-review]")?.addEventListener("click", reviewPotentialCustomerMeeting);
  $("[data-customer-contract-open]")?.addEventListener("click", () => {
    const panel = $("[data-contract-prep]");
    const record = selectedPotentialCustomer();
    if (!panel || !record) return;
    prepareOnsiteContractIntegration(record);
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  $("[data-contract-prep-close]")?.addEventListener("click", () => {
    const panel = $("[data-contract-prep]");
    if (panel) panel.hidden = true;
  });
  $("[data-contract-delivery]")?.addEventListener("change", (event) => {
    const record = selectedPotentialCustomer();
    if (!record) return;
    record.contractDelivery = event.currentTarget.value;
    record.updatedAt = new Date().toISOString();
    saveState();
  });
  [
    "[data-contract-special-notes]",
    "[data-contract-sale-start]",
    "[data-contract-sale-end]"
  ].forEach((selector) => $(selector)?.addEventListener("change", syncContractPrepFieldsToRecord));
  $("[data-contract-sale-calendar]")?.addEventListener("click", reviewPotentialCustomerSaleDates);
  $("[data-contract-check-address-mode]")?.addEventListener("change", () => {
    toggleMailingAddressFields(
      $("[data-contract-check-address-mode]"),
      $("[data-contract-mailing-address-fields]")
    );
    syncContractPrepFieldsToRecord();
  });
  [
    "[data-contract-mailing-street]",
    "[data-contract-mailing-line2]",
    "[data-contract-mailing-city]",
    "[data-contract-mailing-state]",
    "[data-contract-mailing-zip]"
  ].forEach((selector) => $(selector)?.addEventListener("change", syncContractPrepFieldsToRecord));
  $("[data-contract-details-confirm]")?.addEventListener("change", () => {
    const record = selectedPotentialCustomer();
    if (record) updateOnsiteContractReviewState(record);
  });
  $("[data-view-onsite-contract]")?.addEventListener("click", (event) => {
    const record = selectedPotentialCustomer();
    if (!record) {
      event.preventDefault();
      return;
    }
    syncContractPrepFieldsToRecord({ resetConfirmation: false });
    const missing = missingOnsiteContractFields(record);
    if (missing.length) {
      event.preventDefault();
      const message = $("[data-customer-workflow-message]");
      if (message) message.textContent = `Add ${missing.join(", ")} to the Potential Customer record before reviewing the contract.`;
      editSelectedPotentialCustomer();
      return;
    }
    if (!$("[data-contract-details-confirm]")?.checked) {
      event.preventDefault();
      const message = $("[data-customer-workflow-message]");
      if (message) message.textContent = "Confirm the customer details, check/report address, and Special Notes or Agreements before opening read-only review.";
      return;
    }
    event.currentTarget.href = onsiteContractViewerUrl(record);
  });
  $("[data-contract-signed-confirm]")?.addEventListener("change", (event) => {
    const button = $("[data-contract-mark-signed]");
    const record = selectedPotentialCustomer();
    if (button) button.disabled = !event.currentTarget.checked || Boolean(record?.customerCode);
  });
  $("[data-contract-mark-signed]")?.addEventListener("click", recordSignedCustomerContract);
  $("[data-customer-edit]")?.addEventListener("click", editSelectedPotentialCustomer);
  resetPotentialCustomerForm();
}

function renderPotentialCustomers() {
  const list = $("[data-potential-customer-list]");
  const count = $("[data-potential-customer-count]");
  if (!list || !count) return;
  const total = state.potentialCustomers.length;
  const query = normalizedCustomerSearch(potentialCustomerSearch);
  const records = state.potentialCustomers
    .filter((record) => {
      if (potentialCustomerStatusFilter === "signed" && !record.customerCode) return false;
      if (potentialCustomerStatusFilter === "potential" && record.customerCode) return false;
      return !query || customerSearchText(record).includes(query);
    })
    .slice()
    .sort(comparePotentialCustomers);
  count.textContent = !customerRecoveryComplete && total === 0
    ? "Checking…"
    : records.length === total
    ? `${total} ${total === 1 ? "record" : "records"}`
    : `${records.length} of ${total}`;
  const clearSearch = $("[data-potential-customer-search-clear]");
  if (clearSearch) clearSearch.hidden = !potentialCustomerSearch;
  list.replaceChildren(
    ...(records.length
      ? records.map(potentialCustomerListItem)
      : [staffEmptyNote(
          !customerRecoveryComplete
            ? "Checking browser storage for previously saved customers…"
            : total
              ? "No saved customers match this search and filing status."
              : "No potential customers saved on this device yet."
        )])
  );
  if (selectedPotentialCustomerId && !state.potentialCustomers.some((item) => item.id === selectedPotentialCustomerId)) {
    selectedPotentialCustomerId = "";
  }
  renderPotentialCustomerWorkspace();
}

function potentialCustomerListItem(record) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.potentialCustomerId = record.id;
  button.className = [
    "customer-record-button",
    record.id === selectedPotentialCustomerId ? "is-active" : "",
    record.id === justSavedPotentialCustomerId ? "is-just-saved" : ""
  ].filter(Boolean).join(" ");
  button.append(
    divEl("customer-record-title", [
      strongEl(potentialCustomerName(record)),
      spanEl("customer-record-code", record.customerCode ? `Customer ${record.customerCode}` : "No customer code")
    ]),
    pEl("", `${formatPotentialCustomerMeeting(record)} · ${record.phone || "No phone"}`),
    pEl("", record.address || "No sale-site address")
  );
  button.addEventListener("click", () => {
    selectedPotentialCustomerId = record.id;
    justSavedPotentialCustomerId = "";
    renderPotentialCustomers();
  });
  return button;
}

function cleanFormValue(value) {
  return String(value || "").trim();
}

function normalizedCustomerSearch(value) {
  return String(value || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function customerSearchText(record) {
  return normalizedCustomerSearch([
    potentialCustomerName(record),
    record.phone,
    record.email,
    record.address,
    record.saleSiteStreet,
    record.saleSiteLine2,
    record.saleSiteCity,
    record.saleSiteState,
    record.saleSiteZip,
    record.meetingDate,
    record.customerCode,
    record.notes,
    record.specialNotesAgreements
  ].filter(Boolean).join(" "));
}

function comparePotentialCustomers(a, b) {
  if (potentialCustomerSort === "name") {
    return potentialCustomerName(a).localeCompare(potentialCustomerName(b), undefined, { sensitivity: "base" });
  }
  if (potentialCustomerSort === "newest") {
    return String(b.updatedAt || b.createdAt || "").localeCompare(String(a.updatedAt || a.createdAt || ""));
  }
  if (potentialCustomerSort === "code") {
    return String(a.customerCode || "9999").localeCompare(String(b.customerCode || "9999"))
      || potentialCustomerName(a).localeCompare(potentialCustomerName(b));
  }
  return `${b.meetingDate || ""}T${b.meetingTime || ""}`.localeCompare(`${a.meetingDate || ""}T${a.meetingTime || ""}`);
}

function exportPotentialCustomerBackup() {
  const payload = {
    type: "verns-potential-customer-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    sourceOrigin: location.origin,
    potentialCustomers: state.potentialCustomers
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `verns-potential-customers-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  setCustomerRecoveryStatus(
    `Exported ${state.potentialCustomers.length} ${state.potentialCustomers.length === 1 ? "customer" : "customers"}. Import this file on the other preview or production origin.`,
    "success"
  );
}

async function importPotentialCustomerBackup(event) {
  const [file] = event.currentTarget.files || [];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    const records = Array.isArray(imported?.potentialCustomers)
      ? imported.potentialCustomers
      : Array.isArray(imported?.records)
        ? imported.records
        : [];
    if (!records.length) throw new Error("No potential customers found in this backup.");
    if (isSharedCustomerWorkspaceConnected()) {
      localCustomerRecordsForMigration = mergePotentialCustomerRecords([localCustomerRecordsForMigration, records]);
      renderSharedCustomerWorkspace({
        mode: "connected",
        user: sharedCustomerWorkspace.user,
        message: `Loaded ${records.length} backup ${records.length === 1 ? "record" : "records"} for review. Use Review and upload local records to send them to Supabase.`
      });
      return;
    }
    const before = state.potentialCustomers.length;
    state.potentialCustomers = mergePotentialCustomerRecords([state.potentialCustomers, records]);
    await persistPotentialCustomersToDatabase();
    customerDatabaseReady = true;
    customerRecoveryComplete = true;
    saveState();
    renderPotentialCustomers();
    const added = state.potentialCustomers.length - before;
    setCustomerRecoveryStatus(
      `Imported ${records.length} backup ${records.length === 1 ? "record" : "records"}; ${added} ${added === 1 ? "customer was" : "customers were"} added and duplicates were kept to one record.`,
      "success"
    );
  } catch (error) {
    setCustomerRecoveryStatus(error.message || "That customer backup could not be imported.", "error");
  } finally {
    event.currentTarget.value = "";
  }
}

function renderPotentialCustomerWorkspace() {
  const workspace = $("[data-potential-customer-workspace]");
  if (!workspace) return;
  const record = selectedPotentialCustomer();
  workspace.hidden = !record;
  if (!record) return;
  $("[data-customer-workspace-name]").textContent = potentialCustomerName(record);
  $("[data-customer-workspace-meta]").textContent = [
    formatPotentialCustomerMeeting(record),
    record.address,
    record.phone,
    record.email
  ].filter(Boolean).join(" · ");
  const status = $("[data-customer-workspace-status]");
  status.textContent = record.customerCode ? `Signed · Customer ${record.customerCode}` : "Potential customer · No code";
  status.classList.toggle("is-signed", Boolean(record.customerCode));
  const delivery = $("[data-contract-delivery]");
  if (delivery) delivery.value = record.contractDelivery || "";
  renderOnsiteContractPrefill(record);
  const signedConfirm = $("[data-contract-signed-confirm]");
  const signedButton = $("[data-contract-mark-signed]");
  if (signedConfirm) {
    signedConfirm.checked = false;
    signedConfirm.disabled = Boolean(record.customerCode);
  }
  if (signedButton) {
    signedButton.disabled = true;
    signedButton.textContent = record.customerCode
      ? `Signed contract recorded · Customer ${record.customerCode}`
      : "Record signed contract and assign next code";
  }
  const message = $("[data-customer-workflow-message]");
  if (message) {
    message.textContent = record.customerCode
      ? `Code ${record.customerCode} was assigned after the contract was recorded as signed.`
      : "No external contract, delivery, calendar, or Lightspeed service has been called.";
  }
  setCalendarStatus(
    googleCalendarSyncIsConfigured()
      ? record.googleCalendarMeetingEventId
        ? "This customer meeting is linked to Vern's Google Calendar. Saving changed meeting details will update the same event."
        : "Google Calendar is connected. Saving this customer will check conflicts and add the meeting automatically."
      : "Automatic conflict checking and sync activate after Vern authorizes Google."
  );
  const prep = $("[data-contract-prep]");
  if (prep) prep.hidden = true;
}

function selectedPotentialCustomer() {
  return state.potentialCustomers.find((item) => item.id === selectedPotentialCustomerId) || null;
}

function resetPotentialCustomerForm(options = {}) {
  const form = $("[data-potential-customer-form]");
  form?.reset();
  if (form?.elements?.meetingDate) form.elements.meetingDate.value = todayIsoDate();
  toggleMailingAddressFields(form?.elements?.checkAddressMode, $("[data-intake-mailing-address-fields]"));
  const title = $("[data-potential-customer-form-title]");
  if (title) title.textContent = "New potential customer";
  const saveButton = $("[data-potential-customer-save]");
  if (saveButton) saveButton.textContent = "Save potential customer";
  if (!options.keepStatus) {
    const saveStatus = $("[data-potential-customer-save-status]");
    if (saveStatus) {
      saveStatus.textContent = "";
      saveStatus.classList.remove("is-error");
    }
  }
}

function editSelectedPotentialCustomer() {
  const record = selectedPotentialCustomer();
  const form = $("[data-potential-customer-form]");
  if (!record || !form) return;
  [
    "id",
    "firstName",
    "lastName",
    "phone",
    "email",
    "saleSiteStreet",
    "saleSiteLine2",
    "saleSiteCity",
    "saleSiteState",
    "saleSiteZip",
    "meetingDate",
    "meetingTime",
    "notes",
    "specialNotesAgreements",
    "checkAddressMode",
    "mailingStreet",
    "mailingLine2",
    "mailingCity",
    "mailingState",
    "mailingZip"
  ].forEach((name) => {
    if (form.elements[name]) form.elements[name].value = record[name] || "";
  });
  if (form.elements.checkAddressMode) form.elements.checkAddressMode.value = record.checkAddressMode === "different" ? "different" : "same";
  toggleMailingAddressFields(form.elements.checkAddressMode, $("[data-intake-mailing-address-fields]"));
  const title = $("[data-potential-customer-form-title]");
  if (title) title.textContent = `Edit ${potentialCustomerName(record)}`;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function launchCustomerTrainingVideo() {
  const record = selectedPotentialCustomer();
  if (!record) return;
  const configuredUrl = String(state.settings.customerTrainingVideoUrl || "").trim();
  if (configuredUrl) {
    window.open(configuredUrl, "_blank", "noopener");
    return;
  }
  const message = $("[data-customer-workflow-message]");
  if (message) message.textContent = "Training video is not configured yet. Add settings.customerTrainingVideoUrl through the documented integration boundary.";
}

function googleCalendarConfig() {
  const configured = window.VERNS_GOOGLE_CALENDAR_CONFIG || {};
  return {
    calendarWebUrl: String(configured.calendarWebUrl || "https://calendar.google.com/calendar/u/0/r"),
    calendarId: String(configured.calendarId || "").trim(),
    syncEndpoint: String(configured.syncEndpoint || "").trim(),
    timeZone: String(configured.timeZone || "America/Detroit")
  };
}

function googleCalendarSyncIsConfigured() {
  const config = googleCalendarConfig();
  return Boolean(config.calendarId && config.syncEndpoint);
}

function openVernsGoogleCalendar() {
  window.open(googleCalendarConfig().calendarWebUrl, "_blank", "noopener");
}

async function reviewPotentialCustomerMeeting() {
  const record = selectedPotentialCustomer();
  if (!record) return;
  if (googleCalendarSyncIsConfigured()) {
    await syncPotentialCustomerMeetingToGoogle(record, { automatic: false });
    return;
  }
  window.open(googleCalendarTemplateUrl(calendarMeetingDetails(record)), "_blank", "noopener");
  setCalendarStatus(
    "The meeting is prefilled in Google Calendar. Check Vern's schedule, choose the correct calendar, then tap Save. Automatic sync is not connected yet."
  );
}

function calendarMeetingDetails(record) {
  const endDate = new Date(`${record.meetingDate}T${record.meetingTime || "09:00"}:00`);
  endDate.setHours(endDate.getHours() + 1);
  const description = [
    `Potential customer: ${potentialCustomerName(record)}`,
    `Phone: ${record.phone || ""}`,
    `Email: ${record.email || "Not provided"}`,
    record.notes ? `Notes: ${record.notes}` : ""
  ].filter(Boolean).join("\n");
  return {
    kind: "potential-customer-meeting",
    localRecordId: record.id,
    existingEventId: record.googleCalendarMeetingEventId || null,
    summary: `Potential customer visit - ${potentialCustomerName(record)}`,
    location: record.address,
    description,
    start: {
      dateTime: `${record.meetingDate}T${record.meetingTime}:00`,
      timeZone: googleCalendarConfig().timeZone
    },
    end: {
      dateTime: `${todayIsoDateForLocalDate(endDate)}T${localTimeForDate(endDate)}:00`,
      timeZone: googleCalendarConfig().timeZone
    }
  };
}

function calendarSaleDetails(record) {
  const startDate = String(record.saleStartDate || "");
  const endDate = String(record.saleEndDate || "");
  const exclusiveEnd = addDaysToIsoDate(endDate, 1);
  return {
    kind: "onsite-sale",
    localRecordId: record.id,
    existingEventId: record.googleCalendarSaleEventId || null,
    summary: `Estate sale - ${potentialCustomerName(record)}`,
    location: record.address,
    description: `Scheduled sale for ${potentialCustomerName(record)}\nPhone: ${record.phone || ""}`,
    start: { date: startDate },
    end: { date: exclusiveEnd }
  };
}

function googleCalendarTemplateUrl(details) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: details.summary,
    location: details.location || "",
    details: details.description || "",
    ctz: googleCalendarConfig().timeZone
  });
  if (details.start.date) {
    params.set("dates", `${details.start.date.replaceAll("-", "")}/${details.end.date.replaceAll("-", "")}`);
  } else {
    const compact = (value) => value.replace(/[-:]/g, "");
    params.set("dates", `${compact(details.start.dateTime)}/${compact(details.end.dateTime)}`);
  }
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

async function syncPotentialCustomerMeetingToGoogle(record, { automatic = false } = {}) {
  if (!googleCalendarSyncIsConfigured()) {
    if (!automatic) setCalendarStatus("Automatic Google Calendar sync is not connected yet.");
    return null;
  }
  setCalendarStatus("Checking Vern's calendar for conflicts…");
  try {
    const result = await postGoogleCalendarOperation("upsert", calendarMeetingDetails(record), true);
    if (result.conflict && !result.event) {
      setCalendarStatus("This time conflicts with Vern's calendar. No meeting was added; open the calendar and choose another time.", true);
      record.googleCalendarMeetingSyncStatus = "conflict";
    } else {
      record.googleCalendarMeetingEventId = result.event?.id || record.googleCalendarMeetingEventId || "";
      record.googleCalendarMeetingHtmlLink = result.event?.htmlLink || "";
      record.googleCalendarMeetingSyncedAt = new Date().toISOString();
      record.googleCalendarMeetingSyncStatus = result.conflict ? "synced-with-warning" : "synced";
      setCalendarStatus(result.conflict
        ? "Meeting synced, but Google reported a possible conflict. Review Vern's calendar."
        : "Meeting saved to Vern's Google Calendar. No conflict was reported.");
    }
    await persistCalendarFields(record);
    return result;
  } catch (error) {
    setCalendarStatus(`Customer saved, but Google Calendar did not sync: ${error.message}`, true);
    return null;
  }
}

async function reviewPotentialCustomerSaleDates() {
  const record = selectedPotentialCustomer();
  if (!record) return;
  syncContractPrepFieldsToRecord({ resetConfirmation: false });
  const saleDateError = validateSaleDates(record.saleStartDate, record.saleEndDate);
  if (saleDateError) {
    setSaleCalendarStatus(saleDateError, true);
    return;
  }
  if (!googleCalendarSyncIsConfigured()) {
    window.open(googleCalendarTemplateUrl(calendarSaleDetails(record)), "_blank", "noopener");
    setSaleCalendarStatus("The sale dates are prefilled in Google Calendar. Check for conflicts, choose Vern's calendar, then tap Save.");
    return;
  }
  setSaleCalendarStatus("Checking Vern's calendar and preparing the sale hold…");
  try {
    const result = await postGoogleCalendarOperation("upsert", calendarSaleDetails(record), true);
    if (result.conflict && !result.event) {
      setSaleCalendarStatus("These sale dates conflict with Vern's calendar. No hold was added.", true);
      return;
    }
    record.googleCalendarSaleEventId = result.event?.id || record.googleCalendarSaleEventId || "";
    record.googleCalendarSaleHtmlLink = result.event?.htmlLink || "";
    record.googleCalendarSaleSyncedAt = new Date().toISOString();
    await persistCalendarFields(record);
    setSaleCalendarStatus(result.conflict
      ? "Sale hold synced with a possible-conflict warning. Review Vern's calendar."
      : "Sale dates saved to Vern's Google Calendar. No conflict was reported.");
  } catch (error) {
    setSaleCalendarStatus(`Sale dates are saved with the customer, but Google Calendar did not sync: ${error.message}`, true);
  }
}

async function postGoogleCalendarOperation(operation, eventDetails, checkFreeBusy) {
  const config = googleCalendarConfig();
  const accessToken = isSharedCustomerWorkspaceConnected()
    ? await sharedCustomerWorkspace.getAccessToken()
    : "";
  if (!accessToken) throw new Error("employee shared-workspace sign-in is required");
  const response = await fetch(config.syncEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      operation,
      calendarId: config.calendarId,
      timeZone: config.timeZone,
      checkFreeBusy,
      event: eventDetails
    })
  });
  if (!response.ok) throw new Error(`calendar service returned ${response.status}`);
  const result = await response.json();
  if (!result || result.ok !== true) throw new Error(result?.message || "calendar service rejected the request");
  return result;
}

async function persistCalendarFields(record) {
  record.updatedAt = new Date().toISOString();
  if (isSharedCustomerWorkspaceConnected()) {
    const saved = await sharedCustomerWorkspace.upsertCustomer(record);
    const index = state.potentialCustomers.findIndex((item) => item.id === record.id);
    if (index >= 0 && saved) state.potentialCustomers[index] = saved;
  } else {
    await persistPotentialCustomersToDatabase();
    saveState();
  }
}

function setCalendarStatus(text, error = false) {
  const target = $("[data-customer-calendar-status]");
  if (target) {
    target.textContent = text;
    target.classList.toggle("is-error", error);
  }
  const workflow = $("[data-customer-workflow-message]");
  if (workflow) workflow.textContent = text;
}

function setSaleCalendarStatus(text, error = false) {
  const target = $("[data-contract-sale-calendar-status]");
  if (target) {
    target.textContent = text;
    target.classList.toggle("is-error", error);
  }
}

async function recordSignedCustomerContract() {
  const record = selectedPotentialCustomer();
  const confirmed = $("[data-contract-signed-confirm]")?.checked;
  if (!record || !confirmed || record.customerCode) return;
  if (!confirm("Record this contract as signed and permanently assign the next four-digit customer code?")) return;
  if (isSharedCustomerWorkspaceConnected()) {
    const button = $("[data-contract-mark-signed]");
    if (button) button.disabled = true;
    try {
      const signedRecord = await sharedCustomerWorkspace.recordSignedContract(record.id);
      const index = state.potentialCustomers.findIndex((item) => item.id === record.id);
      if (index >= 0) state.potentialCustomers[index] = signedRecord;
      selectedPotentialCustomerId = signedRecord.id;
      renderPotentialCustomers();
      setSharedWorkspaceStatus(`Signed contract recorded with customer code ${signedRecord.customerCode}.`, "success");
    } catch (error) {
      setSharedWorkspaceStatus(`Signed-contract recording failed: ${error.message}`, "error");
      if (button) button.disabled = false;
    }
    return;
  }
  const code = nextCustomerCode();
  if (!code) {
    alert("The four-digit customer code range is full.");
    return;
  }
  record.status = "contract-signed";
  record.customerCode = code;
  record.contractSignedAt = new Date().toISOString();
  record.updatedAt = record.contractSignedAt;
  saveState();
  renderPotentialCustomers();
}

// Integration boundary: replace this local payload handoff only after an
// approved contract provider and authenticated backend are configured.
function prepareOnsiteContractIntegration(record) {
  const contractFields = onsiteContractFields(record);
  const mailingAddress = onsiteContractMailingAddress(record);
  const saleSiteAddress = onsiteContractSaleSiteAddress(record);
  return {
    workflow: "onsite-estate-sale",
    potentialCustomerId: record.id,
    customerCode: record.customerCode || null,
    customer: {
      firstName: record.firstName,
      lastName: record.lastName,
      phone: contractFields.primaryPhone,
      email: record.email,
      saleSiteAddress: contractFields.saleSiteAddress
    },
    contractFields,
    saleSiteAddress,
    mailingAddress,
    meeting: {
      date: record.meetingDate,
      time: record.meetingTime,
      notes: record.notes
    },
    scheduledSale: {
      startDate: record.saleStartDate || null,
      endDate: record.saleEndDate || null,
      formatted: contractFields.scheduledSaleDates,
      timeZone: "America/Detroit"
    },
    deliveryChoice: record.contractDelivery || null,
    signatureDates: {
      displayFormat: "MM/DD/YYYY",
      displayTimeZone: "America/Detroit",
      timestampAuthority: "verified-signature-provider",
      customer: {
        timestampField: "customerSignedAt",
        contractDateField: "customerSignatureDate"
      },
      authorizedRepresentative: {
        timestampField: "representativeSignedAt",
        contractDateField: "representativeSignatureDate"
      },
      completeContractTimestampField: "contractSignedAt"
    },
    requestedActions: {
      captureSignature: true,
      applyVerifiedSignatureDates: true,
      generateSignedPdf: true,
      deliverSignedPdf: true,
      createLightspeedCustomer: true
    }
  };
}

function renderOnsiteContractPrefill(record) {
  const fields = onsiteContractFields(record);
  const targets = {
    clientName: $("[data-contract-prefill-client]"),
    primaryPhone: $("[data-contract-prefill-phone]"),
    saleSiteAddress: $("[data-contract-prefill-address]"),
    checkAndReportAddress: $("[data-contract-prefill-mailing-address]")
  };
  Object.entries(targets).forEach(([key, target]) => {
    if (target) target.textContent = fields[key] || "Missing - edit customer";
  });
  const specialNotes = $("[data-contract-special-notes]");
  const saleStart = $("[data-contract-sale-start]");
  const saleEnd = $("[data-contract-sale-end]");
  const addressMode = $("[data-contract-check-address-mode]");
  if (specialNotes) specialNotes.value = record.specialNotesAgreements || "";
  if (saleStart) saleStart.value = record.saleStartDate || "";
  if (saleEnd) saleEnd.value = record.saleEndDate || "";
  if (addressMode) addressMode.value = record.checkAddressMode === "different" ? "different" : "same";
  const prepFields = {
    mailingStreet: $("[data-contract-mailing-street]"),
    mailingLine2: $("[data-contract-mailing-line2]"),
    mailingCity: $("[data-contract-mailing-city]"),
    mailingState: $("[data-contract-mailing-state]"),
    mailingZip: $("[data-contract-mailing-zip]")
  };
  Object.entries(prepFields).forEach(([key, input]) => {
    if (input) input.value = record[key] || "";
  });
  toggleMailingAddressFields(addressMode, $("[data-contract-mailing-address-fields]"));
  renderScheduledSaleDatePreview(record);
  const confirmation = $("[data-contract-details-confirm]");
  if (confirmation) confirmation.checked = false;
  updateOnsiteContractReviewState(record);
}

function updateOnsiteContractReviewState(record) {
  const fields = onsiteContractFields(record);
  const targets = {
    clientName: $("[data-contract-prefill-client]"),
    primaryPhone: $("[data-contract-prefill-phone]"),
    saleSiteAddress: $("[data-contract-prefill-address]"),
    checkAndReportAddress: $("[data-contract-prefill-mailing-address]")
  };
  Object.entries(targets).forEach(([key, target]) => {
    if (target) target.textContent = fields[key] || "Missing - edit customer";
  });
  const missing = missingOnsiteContractFields(record);
  const confirmed = Boolean($("[data-contract-details-confirm]")?.checked);
  const status = $("[data-contract-field-status]");
  if (status) {
    status.textContent = missing.length
      ? `Cannot open a customer-specific contract yet. Add: ${missing.join(", ")}.`
      : confirmed
        ? "Confirmed. The next screen is a read-only customer-specific contract review."
        : "Review these values and the shared contract fields below, then confirm them to enable read-only review.";
    status.classList.toggle("has-missing-fields", Boolean(missing.length));
  }
  const reviewLink = $("[data-view-onsite-contract]");
  if (reviewLink) {
    reviewLink.href = missing.length ? "onsite-contract-viewer.html" : onsiteContractViewerUrl(record);
    reviewLink.classList.toggle("is-disabled", Boolean(missing.length) || !confirmed);
    reviewLink.setAttribute("aria-disabled", String(Boolean(missing.length) || !confirmed));
  }
}

function onsiteContractFields(record) {
  const saleSiteAddress = onsiteContractSaleSiteAddress(record);
  const mailingAddress = onsiteContractMailingAddress(record);
  return {
    clientName: [record.firstName, record.lastName].map((value) => String(value || "").trim()).filter(Boolean).join(" "),
    primaryPhone: String(record.phone || "").trim(),
    saleSiteAddress: saleSiteAddress.formatted,
    scheduledSaleDates: formatScheduledSaleDates(record.saleStartDate, record.saleEndDate),
    specialNotesOrAgreements: String(record.specialNotesAgreements || "").trim(),
    checkAndReportAddress: mailingAddress.formatted
  };
}

function missingOnsiteContractFields(record) {
  const fields = onsiteContractFields(record);
  const saleSiteAddress = onsiteContractSaleSiteAddress(record);
  const mailingAddress = onsiteContractMailingAddress(record);
  return [
    !fields.clientName ? "Client name" : "",
    !fields.primaryPhone ? "Phone" : "",
    !saleSiteAddress.street ? "Sale Site street" : "",
    !saleSiteAddress.city ? "Sale Site city" : "",
    !saleSiteAddress.state ? "Sale Site state" : "",
    !saleSiteAddress.zip ? "Sale Site ZIP" : "",
    !record.saleStartDate ? "Sale start date" : "",
    !record.saleEndDate ? "Sale end date" : "",
    validateSaleDates(record.saleStartDate, record.saleEndDate),
    mailingAddress.mode === "different" && !mailingAddress.street ? "Mailing street" : "",
    mailingAddress.mode === "different" && !mailingAddress.city ? "Mailing city" : "",
    mailingAddress.mode === "different" && !mailingAddress.state ? "Mailing state" : "",
    mailingAddress.mode === "different" && !mailingAddress.zip ? "Mailing ZIP" : ""
  ].filter(Boolean);
}

function onsiteContractMailingAddress(record) {
  const mode = record.checkAddressMode === "different" ? "different" : "same";
  const saleSiteAddress = onsiteContractSaleSiteAddress(record);
  const street = mode === "different" ? String(record.mailingStreet || "").trim() : saleSiteAddress.street;
  const line2 = mode === "different" ? String(record.mailingLine2 || "").trim() : saleSiteAddress.line2;
  const city = mode === "different" ? String(record.mailingCity || "").trim() : saleSiteAddress.city;
  const stateCode = mode === "different" ? String(record.mailingState || "").trim().toUpperCase() : saleSiteAddress.state;
  const zip = mode === "different" ? String(record.mailingZip || "").trim() : saleSiteAddress.zip;
  const locality = [city, stateCode, zip].filter(Boolean).join(" ");
  return {
    mode,
    street,
    line2,
    city,
    state: stateCode,
    zip,
    formatted: [street, line2, locality].filter(Boolean).join(", ")
  };
}

function onsiteContractSaleSiteAddress(record) {
  return saleSiteAddressFromValues({
    street: record.saleSiteStreet,
    line2: record.saleSiteLine2,
    city: record.saleSiteCity,
    state: record.saleSiteState,
    zip: record.saleSiteZip,
    legacyAddress: record.address
  });
}

function saleSiteAddressFromValues({ street = "", line2 = "", city = "", state: stateCode = "", zip = "", legacyAddress = "" } = {}) {
  const structured = {
    street: String(street || "").trim(),
    line2: String(line2 || "").trim(),
    city: String(city || "").trim(),
    state: String(stateCode || "").trim().toUpperCase(),
    zip: String(zip || "").trim()
  };
  if (legacyAddress) {
    const legacy = parseLegacySaleSiteAddress(legacyAddress);
    structured.street ||= legacy.street;
    structured.line2 ||= legacy.line2;
    structured.city ||= legacy.city;
    structured.state ||= legacy.state;
    structured.zip ||= legacy.zip;
  }
  const locality = [structured.city, structured.state, structured.zip].filter(Boolean).join(" ");
  return {
    ...structured,
    formatted: [structured.street, structured.line2, locality].filter(Boolean).join(", ")
  };
}

function parseLegacySaleSiteAddress(value) {
  const parts = String(value || "").split(",").map((part) => part.trim()).filter(Boolean);
  const street = parts.shift() || "";
  let city = "";
  let stateCode = "";
  let zip = "";
  if (parts.length >= 2) {
    city = parts.shift() || "";
    const tail = parts.join(" ");
    const stateZip = tail.match(/\b([A-Za-z]{2})\s+(\d{5}(?:-\d{4})?)\b/);
    if (stateZip) {
      stateCode = stateZip[1].toUpperCase();
      zip = stateZip[2];
    }
  } else if (parts.length === 1) {
    const cityStateZip = parts[0].match(/^(.+?)\s+([A-Za-z]{2})\s+(\d{5}(?:-\d{4})?)$/);
    if (cityStateZip) {
      city = cityStateZip[1].trim();
      stateCode = cityStateZip[2].toUpperCase();
      zip = cityStateZip[3];
    } else {
      city = parts[0];
    }
  }
  return { street, line2: "", city, state: stateCode, zip };
}

function normalizePotentialCustomerRecord(record) {
  const saleSiteAddress = onsiteContractSaleSiteAddress(record || {});
  return {
    ...(record || {}),
    saleSiteStreet: saleSiteAddress.street,
    saleSiteLine2: saleSiteAddress.line2,
    saleSiteCity: saleSiteAddress.city,
    saleSiteState: saleSiteAddress.state,
    saleSiteZip: saleSiteAddress.zip,
    address: saleSiteAddress.formatted || String(record?.address || "").trim()
  };
}

function syncContractPrepFieldsToRecord({ resetConfirmation = true } = {}) {
  const record = selectedPotentialCustomer();
  if (!record) return;
  record.saleStartDate = String($("[data-contract-sale-start]")?.value || "");
  record.saleEndDate = String($("[data-contract-sale-end]")?.value || "");
  record.specialNotesAgreements = String($("[data-contract-special-notes]")?.value || "").trim();
  record.checkAddressMode = $("[data-contract-check-address-mode]")?.value === "different" ? "different" : "same";
  record.mailingStreet = String($("[data-contract-mailing-street]")?.value || "").trim();
  record.mailingLine2 = String($("[data-contract-mailing-line2]")?.value || "").trim();
  record.mailingCity = String($("[data-contract-mailing-city]")?.value || "").trim();
  record.mailingState = String($("[data-contract-mailing-state]")?.value || "").trim().toUpperCase();
  record.mailingZip = String($("[data-contract-mailing-zip]")?.value || "").trim();
  record.updatedAt = new Date().toISOString();
  if (resetConfirmation) {
    const confirmation = $("[data-contract-details-confirm]");
    if (confirmation) confirmation.checked = false;
  }
  saveState();
  renderScheduledSaleDatePreview(record);
  updateOnsiteContractReviewState(record);
}

function renderScheduledSaleDatePreview(record) {
  const target = $("[data-contract-sale-dates-preview]");
  if (!target) return;
  const error = validateSaleDates(record.saleStartDate, record.saleEndDate);
  target.textContent = error || formatScheduledSaleDates(record.saleStartDate, record.saleEndDate) || "No sale dates selected";
  target.classList.toggle("is-error", Boolean(error));
}

function formatScheduledSaleDates(startDate, endDate) {
  if (!startDate || !endDate || validateSaleDates(startDate, endDate)) return "";
  const format = (value) => new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${value}T12:00:00Z`));
  return startDate === endDate ? format(startDate) : `${format(startDate)} - ${format(endDate)}`;
}

function validateSaleDates(startDate, endDate) {
  if (!startDate || !endDate) return "";
  return endDate < startDate ? "Sale end date must be on or after the start date" : "";
}

function addDaysToIsoDate(value, days) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function toggleMailingAddressFields(select, container) {
  if (!select || !container) return;
  const different = select.value === "different";
  container.hidden = !different;
  container.querySelectorAll("input").forEach((input) => {
    const optional = input.name === "mailingLine2" || input.matches("[data-contract-mailing-line2]");
    input.required = different && !optional;
  });
}

function onsiteContractViewerUrl(record) {
  try {
    localStorage.setItem("vernsOnsiteContractReviewHandoffV1", JSON.stringify({
      createdAt: Date.now(),
      customerId: record.id,
      record: { ...record }
    }));
  } catch (error) {
    console.warn("Could not prepare the browser handoff for contract review.", error);
  }
  return `onsite-contract-viewer.html?customer=${encodeURIComponent(record.id)}`;
}

function nextCustomerCode() {
  const usedCodes = state.potentialCustomers
    .map((record) => String(record.customerCode || ""))
    .filter((code) => /^\d{4}$/.test(code))
    .map(Number);
  const next = Math.max(0, ...usedCodes) + 1;
  return next <= 9999 ? String(next).padStart(4, "0") : "";
}

function potentialCustomerName(record) {
  return [record.firstName, record.lastName].filter(Boolean).join(" ") || "Unnamed customer";
}

function formatPotentialCustomerMeeting(record) {
  const date = record.meetingDate ? displayDate(record.meetingDate) : "Date not set";
  const time = record.meetingTime ? formatTimeValue(record.meetingTime) : "Time not set";
  return `${date} at ${time}`;
}

function compactCalendarDateTime(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "") || !/^\d{2}:\d{2}$/.test(time || "")) return "";
  return `${date.replaceAll("-", "")}T${time.replace(":", "")}00`;
}

function compactCalendarUtcDateTime(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function todayIsoDateForLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function localTimeForDate(date) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function escapeIcsText(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadTextFile(filename, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function populateCategorySelects() {
  const categories = Object.entries(window.VERNS_PRICE_GUIDE);
  const html = categories.map(([value, guide]) => `<option value="${value}">${guide.label}</option>`).join("");
  $$("[data-category-select], [data-market-category-select]").forEach((select) => {
    select.innerHTML = html;
  });
  const photoTypeHtml = PHOTO_CATEGORY_FILTERS
    .filter((category) => category.value !== "all")
    .map((category) => `<option value="${category.value}">${category.label}</option>`)
    .join("");
  $$("[data-photo-item-type-select]").forEach((select) => {
    select.innerHTML = photoTypeHtml;
  });
}

function renderSettings() {
  const settings = state.settings;
  const currentYear = $("[data-current-year]");
  if (currentYear) currentYear.textContent = new Date().getFullYear();
  const businessHours = $("[data-business-hours]");
  if (businessHours) businessHours.textContent = settings.shortHours || settings.hours;
  const locationLabel = $("[data-business-location-label]");
  if (locationLabel) locationLabel.textContent = settings.location || "Norton Shores, MI";
  else {
    const businessLocation = $("[data-business-location]");
    if (businessLocation) businessLocation.textContent = settings.location || "Norton Shores, MI";
  }
  $$("[data-business-address]").forEach((item) => {
    item.textContent = settings.address;
  });
  renderVisitHours(settings.hours);

  $$("[data-business-phone]").forEach((phoneLink) => {
    const phoneDigits = settings.phone.replace(/\D/g, "");
    const phoneHref = phoneDigits.length === 10
      ? `tel:+1${phoneDigits}`
      : `tel:${settings.phone.replace(/[^\d+]/g, "")}`;
    phoneLink.textContent = phoneLink.hasAttribute("data-business-phone-action")
      ? `Call ${settings.phone}`
      : settings.phone;
    phoneLink.href = phoneHref;
  });

  const emailLink = $("[data-business-email]");
  if (emailLink) {
    emailLink.textContent = settings.email || "Message on Facebook";
    emailLink.href = settings.email ? `mailto:${settings.email}` : settings.facebookUrl || "#";
  }

  $$("[data-business-facebook]").forEach((link) => {
    const label = link.querySelector("[data-business-facebook-label]");
    if (label) label.textContent = "Verns Facebook";
    else link.textContent = "Verns Facebook";
    link.href = settings.facebookUrl || "#";
  });

  $$("[data-business-directions]").forEach((link) => {
    link.href = directionsUrl(settings.address);
  });

  const estateLink = $("[data-estate-link]");
  const companyUrl = getEstateCompanyUrl(settings.companyUrl);
  const liveSaleUrl = getLiveEstateSaleUrl(settings.saleUrl);
  const configuredSale = liveSaleUrl && (state.estateSales || []).find((sale) => normalizeUrlForCompare(sale.url) === normalizeUrlForCompare(liveSaleUrl));
  const configuredSaleIsClosed = configuredSale && !["upcoming", "live"].includes(completeEndedEstateSale(configuredSale).status);
  const activeSaleUrl = getPrimaryEstateSaleUrl() || (configuredSaleIsClosed ? "" : liveSaleUrl);
  const publicEstateUrl = activeSaleUrl || companyUrl;

  $$("[data-estate-company-link]").forEach((link) => {
    link.href = publicEstateUrl;
    if (activeSaleUrl && link.textContent.trim() && !link.querySelector("img")) {
      link.textContent = "Upcoming Sales on EstateSales.NET";
      link.setAttribute("aria-label", "Open upcoming EstateSales.NET sale");
    }
  });
  if (activeSaleUrl) {
    if (estateLink) {
      estateLink.href = activeSaleUrl;
      estateLink.textContent = "View Current Sale Photos";
      estateLink.removeAttribute("aria-disabled");
    }
  } else {
    if (estateLink) {
      estateLink.href = companyUrl;
      estateLink.textContent = "Open EstateSales.NET Page";
      estateLink.removeAttribute("aria-disabled");
    }
  }

  const embedWrap = $("[data-estate-embed-wrap]");
  const embed = $("[data-estate-embed]");
  if (embedWrap && embed && settings.embedUrl && isEstateSalesUrl(settings.embedUrl)) {
    embed.src = settings.embedUrl;
    embedWrap.hidden = false;
  } else if (embedWrap && embed) {
    embed.removeAttribute("src");
    embedWrap.hidden = true;
  }

  const settingsForm = $("[data-settings-form]");
  if (settingsForm) {
    settingsForm.companyUrl.value = settings.companyUrl || DEFAULT_ESTATE_COMPANY_URL;
    settingsForm.saleUrl.value = settings.saleUrl || "";
    settingsForm.embedUrl.value = settings.embedUrl || "";
    settingsForm.address.value = settings.address || "";
    settingsForm.phone.value = settings.phone || "";
    settingsForm.email.value = settings.email || "";
    settingsForm.facebookUrl.value = settings.facebookUrl || "";
    settingsForm.hours.value = settings.hours || "";
    settingsForm.aiEndpoint.value = settings.aiEndpoint || "";
    settingsForm.salesSyncUrl.value = settings.salesSyncUrl || "";
    settingsForm.salesAutoSync.checked = settings.salesAutoSync !== false;
  }

  renderEstateSalesWorkflowSettings();

  const syncStatus = $("[data-sales-sync-status]");
  if (syncStatus) {
    syncStatus.textContent = lastSalesSyncStatus || "Daily sync uses Vern's backend. EstateSales.NET page-checking stays disabled on the server unless permission is configured.";
  }
}

function renderEstateSalesWorkflowSettings() {
  const form = $("[data-estate-workflow-form]");
  if (!form) return;

  const workflow = normalizeEstateSalesWorkflow(
    state.settings.estateSalesWorkflow,
    window.VERNS_STARTER_DATA?.settings?.estateSalesWorkflow
  );
  const saleId = workflow.saleId || estateSalesNumericIdFromUrl(workflow.saleWizardUrl) || estateSalesNumericIdFromUrl(workflow.liveSaleUrl);
  const command = estateSalesWorkflowCommand(workflow);
  form.lightspeedCategoryCode.value = workflow.lightspeedCategoryCode || "";
  form.saleStatus.value = workflow.saleStatus || "not-live";
  form.saleWizardUrl.value = workflow.saleWizardUrl || "";
  form.liveSaleUrl.value = workflow.liveSaleUrl || "";
  form.stageCommand.value = command;

  const openLink = $("[data-estate-workflow-open]");
  if (openLink) {
    openLink.href = estateSalesPicturesUrl({ ...workflow, saleId });
  }
  const liveLink = $("[data-estate-workflow-live-open]");
  if (liveLink) {
    liveLink.href = workflow.liveSaleUrl || "https://www.estatesales.net/";
    liveLink.setAttribute("aria-disabled", workflow.liveSaleUrl ? "false" : "true");
  }

  const summary = $("[data-estate-workflow-summary]");
  if (summary) {
    summary.replaceChildren(
      workflowSummaryLine("Status", workflow.saleStatus === "live" ? "Live / published" : "Not live yet"),
      workflowSummaryLine("EstateSales target", saleId ? `Sale ${saleId}` : "Paste sale URL"),
      workflowSummaryLine("Pictures manager", workflow.saleWizardUrl ? "Ready" : "Needs sale-wizard URL"),
      workflowSummaryLine("Live listing", workflow.liveSaleUrl ? "Saved" : "Add after publish"),
      workflowSummaryLine("Lightspeed category", workflow.lightspeedCategoryCode || "Add category code"),
      workflowSummaryLine("Required item data", "quantity, price, and picture")
    );
  }

  const status = $("[data-estate-workflow-status]");
  if (status) {
    status.textContent = workflow.lastUpdated
      ? `Saved ${new Date(workflow.lastUpdated).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}. This does not publish anything.`
      : "Ready. Save this target before staging the next sale.";
  }
}

function workflowSummaryLine(label, value) {
  const row = divEl("workflow-summary-line");
  row.append(strongEl(label), spanEl("", value));
  return row;
}

function directionsUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || "Vern's Estate Sale Warehouse Norton Shores MI")}`;
}

function isEstateSalesUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "estatesales.net" || url.hostname.endsWith(".estatesales.net"));
  } catch {
    return false;
  }
}

function isSaleWizardPicturesUrl(value) {
  try {
    const url = new URL(value);
    return isEstateSalesUrl(value) && /\/account\/sale-wizard\/pictures\/\d+/i.test(url.pathname);
  } catch {
    return false;
  }
}

function getEstateCompanyUrl(value) {
  return isEstateSalesUrl(value) ? value : DEFAULT_ESTATE_COMPANY_URL;
}

function getLiveEstateSaleUrl(value) {
  if (!isEstateSalesUrl(value)) return "";
  if (isEndedPopUpSaleUrl(value)) return "";
  const url = new URL(value);
  const path = url.pathname.replace(/\/+$/, "");
  return path && !path.startsWith("/companies") ? value : "";
}

function isEndedPopUpSaleUrl(value) {
  return normalizeUrlForCompare(value) === normalizeUrlForCompare(ENDED_POPUP_SALE_URL);
}

function isEndedMonaLakeSaleUrl(value) {
  return normalizeUrlForCompare(value) === normalizeUrlForCompare(ENDED_MONA_LAKE_SALE_URL);
}

function isInactiveStarterSaleUrl(value, starterSales = []) {
  const matchedSale = starterSales.find((sale) => normalizeUrlForCompare(sale.url) === normalizeUrlForCompare(value));
  return Boolean(matchedSale && ["completed", "past", "ended", "canceled"].includes(matchedSale.status));
}

function normalizeUrlForCompare(value) {
  return String(value || "").trim().replace(/\/+$/, "").toLowerCase();
}

function displayUrl(value) {
  return String(value).replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function renderEstateSales() {
  const grid = $("[data-estate-sales-grid]");
  const note = $("[data-sale-board-note]");
  if (!grid) return;

  const sales = getVisibleEstateSales();
  if (!sales.length) {
    grid.replaceChildren(
      divEl("empty-sale-card", [
        headingEl("h3", "No current sale links yet"),
        pEl("", "Open Vern's EstateSales.NET page for the latest public listings."),
        linkEl("btn btn-gold", getEstateCompanyUrl(state.settings.companyUrl), "Open official page")
      ])
    );
    if (note) note.textContent = "Staff can add upcoming sale links from the hidden employee Public Content tab.";
    return;
  }

  grid.replaceChildren(...sales.map(renderEstateSaleCard));
  if (note) note.textContent = "Times can move. Open the yellow buttons for official EstateSales.NET listings and final terms.";
}

function earlyEntryConfig() {
  return window.VERNS_EARLY_ENTRY_CONFIG || {};
}

function getEarlyEntryMaxSpots() {
  const max = Number(earlyEntryConfig().maxPaidSpots);
  return Number.isFinite(max) ? Math.max(1, Math.round(max)) : 40;
}

function getEarlyEntryWaveOneSpots() {
  const value = Number(earlyEntryConfig().waveOneSpots);
  return Number.isFinite(value) ? Math.max(1, Math.round(value)) : 20;
}

function getEarlyEntryWaveTwoStartSpot() {
  const value = Number(earlyEntryConfig().waveTwoStartSpot);
  return Number.isFinite(value) ? Math.max(1, Math.round(value)) : getEarlyEntryWaveOneSpots() + 1;
}

function earlyEntryReservedSpots() {
  const reserved = earlyEntryConfig().reservedSpots;
  if (!Array.isArray(reserved)) return [];
  return reserved.map((item, index) => ({
    id: `reserved-${index + 1}`,
    spot: Number.isFinite(Number(item.spot)) ? Math.round(Number(item.spot)) : index + 1,
    name: item.name || "Reserved",
    status: item.status || "Claimed",
    source: item.source || "Reserved",
    notes: item.notes || "",
    locked: true
  }));
}

function earlyEntryManualSpots() {
  return (state.earlyEntryRoster || []).map((item, index) => ({
    id: item.id || `manual-${index + 1}`,
    spot: Number.isFinite(Number(item.spot)) ? Math.round(Number(item.spot)) : index + 1,
    name: item.name || "Unnamed",
    status: item.status || "Paid",
    source: item.source || "Manual",
    contact: item.contact || "",
    notes: item.notes || "",
    createdAt: item.createdAt || "",
    locked: Boolean(item.locked)
  }));
}

function earlyEntryRosterRows() {
  return [...earlyEntryReservedSpots(), ...earlyEntryManualSpots()]
    .sort((a, b) => a.spot - b.spot || String(a.name).localeCompare(String(b.name)));
}

function getEarlyEntryClaimedCount() {
  const max = getEarlyEntryMaxSpots();
  const previewPaid = Number(earlyEntryConfig().previewPaidSpots);
  const configuredCount = Number.isFinite(previewPaid) ? Math.max(0, Math.round(previewPaid)) : 0;
  const rosterCount = earlyEntryRosterRows().length;
  return Math.min(max, Math.max(configuredCount, rosterCount));
}

function getEarlyEntryPreviewCounts() {
  const max = getEarlyEntryMaxSpots();
  const paid = getEarlyEntryClaimedCount();
  return {
    max,
    paid,
    remaining: Math.max(0, max - paid)
  };
}

function bindEarlyEntryTool() {
  $("[data-refresh-early-entry-roster]")?.addEventListener("click", () => {
    refreshEarlyEntryRoster({ silent: false });
  });

  $("[data-early-entry-manual-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    addManualEarlyEntrySpot(event.currentTarget);
  });
}

function startEarlyEntryRosterAutoRefresh() {
  const endpoint = String(earlyEntryConfig().rosterEndpoint || "").trim();
  if (!endpoint || earlyEntryRosterTimer) return;
  earlyEntryRosterTimer = window.setInterval(() => {
    refreshEarlyEntryRoster({ silent: true });
  }, EARLY_ENTRY_ROSTER_REFRESH_MS);
}

function stopEarlyEntryRosterAutoRefresh() {
  if (!earlyEntryRosterTimer) return;
  window.clearInterval(earlyEntryRosterTimer);
  earlyEntryRosterTimer = null;
}

function staffApiHeaders(extra = {}) {
  return {
    "x-verns-staff-code": PASSCODE,
    ...extra
  };
}

async function addManualEarlyEntrySpot(form) {
  const status = $("[data-early-entry-manual-status]");
  const endpoint = String(earlyEntryConfig().rosterEndpoint || "").trim();
  const data = Object.fromEntries(new FormData(form));
  const name = String(data.name || "").trim();
  if (!name) {
    if (status) status.textContent = "Add a shopper name first.";
    return;
  }

  if (endpoint) {
    if (status) status.textContent = "Saving to live roster...";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        cache: "no-store",
        headers: staffApiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          name,
          contact: String(data.contact || "").trim(),
          source: String(data.source || "Manual").trim(),
          notes: String(data.notes || "").trim()
        })
      });
      if (!response.ok) throw new Error(`Roster returned ${response.status}`);
      form.reset();
      if (status) status.textContent = `${name} added to live roster.`;
      await refreshEarlyEntryRoster({ silent: true });
    } catch {
      if (status) status.textContent = "Live roster save failed. Try Refresh Roster, then add again.";
    }
    return;
  }

  const max = getEarlyEntryMaxSpots();
  const spot = nextEarlyEntrySpot();
  if (!spot || spot > max) {
    if (status) status.textContent = "Early-entry list is full.";
    return;
  }

  state.earlyEntryRoster = [
    ...(state.earlyEntryRoster || []),
    {
      id: createId("early-entry"),
      spot,
      name,
      contact: String(data.contact || "").trim(),
      source: String(data.source || "Stripe").trim(),
      status: String(data.source || "Stripe").toLowerCase() === "stripe" ? "Paid" : String(data.source || "Manual").trim(),
      notes: String(data.notes || "").trim(),
      createdAt: new Date().toISOString()
    }
  ];
  saveState();
  form.reset();
  if (status) status.textContent = `${name} added as spot ${spot}.`;
  renderAll();
}

function nextEarlyEntrySpot() {
  const occupied = new Set(earlyEntryRosterRows().map((row) => row.spot));
  const max = getEarlyEntryMaxSpots();
  const claimed = getEarlyEntryClaimedCount();
  for (let spot = 1; spot <= max; spot += 1) {
    if (spot <= claimed && !occupied.has(spot)) continue;
    if (!occupied.has(spot)) return spot;
  }
  return null;
}

async function refreshEarlyEntryRoster({ silent = false } = {}) {
  const endpoint = String(earlyEntryConfig().rosterEndpoint || "").trim();
  if (!endpoint) {
    earlyEntryRosterLastSync = "Manual preview mode";
    renderEarlyEntryRoster();
    return;
  }

  const status = $("[data-early-entry-roster-status]");
  if (status && !silent) status.textContent = "Checking Stripe roster...";

  try {
    const response = await fetch(endpoint, {
      cache: "no-store",
      headers: staffApiHeaders()
    });
    if (!response.ok) throw new Error(`Roster returned ${response.status}`);
    const data = await response.json();
    const entries = Array.isArray(data.entries) ? data.entries : [];
    state.earlyEntryRoster = entries.map((item, index) => ({
      id: item.id || createId("early-entry"),
      spot: Number.isFinite(Number(item.spot)) ? Math.round(Number(item.spot)) : earlyEntryReservedSpots().length + index + 1,
      name: item.name || item.customerName || item.email || "Paid customer",
      contact: item.contact || item.phone || item.email || "",
      source: item.source || "Stripe",
      status: item.status || "Paid",
      notes: item.notes || "",
      createdAt: item.createdAt || item.created || new Date().toISOString(),
      locked: item.locked !== false
    }));
    earlyEntryRosterLastSync = `Roster synced ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
    saveState();
    renderAll();
  } catch {
    earlyEntryRosterLastSync = "Live roster unavailable";
    renderEarlyEntryRoster();
  }
}

function renderEarlyEntryRoster() {
  const list = $("[data-early-entry-roster-list]");
  const summary = $("[data-early-entry-roster-summary]");
  const status = $("[data-early-entry-roster-status]");
  const sync = $("[data-early-entry-roster-sync]");
  if (!list && !summary && !status && !sync) return;

  const rows = earlyEntryRosterRows();
  const counts = getEarlyEntryPreviewCounts();
  const remainingSpots = Math.max(0, counts.remaining);
  const syncMode = String(earlyEntryConfig().rosterEndpoint || "").trim()
    ? `Live endpoint checks every ${Math.round(EARLY_ENTRY_ROSTER_REFRESH_MS / 1000)} seconds while this page is open.`
    : "Manual backup mode. Add names here only if live roster sync is unavailable.";

  if (summary) {
    summary.textContent = earlyEntryConfig().spotCounterMode === "closed"
      ? `${counts.paid} early-entry names are saved for staff records. Public sign-up is closed.`
      : `${counts.paid} early-entry spots claimed. ${remainingSpots} spots remain out of ${counts.max}.`;
  }
  if (status) {
    status.textContent = earlyEntryRosterLastSync || (String(earlyEntryConfig().rosterEndpoint || "").trim() ? "Ready for live sync" : "Manual backup mode");
  }
  if (sync) {
    sync.textContent = syncMode;
  }
  if (list) {
    list.replaceChildren(...(rows.length ? rows.map(earlyEntryRosterRow) : [staffEmptyNote("No early-entry names yet.")]));
  }
}

function earlyEntryRosterRow(row) {
  const item = divEl(`early-entry-roster-row${row.locked ? " is-reserved" : ""}`);
  const copy = divEl("early-entry-roster-copy", [
    headingEl("h4", row.name),
    pEl("", [row.status, row.source, row.contact, row.notes].filter(Boolean).join(" · "))
  ]);
  item.append(spanEl("early-entry-roster-number", String(row.spot)), copy);

  if (!row.locked) {
    const remove = document.createElement("button");
    remove.className = "tiny-btn";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      state.earlyEntryRoster = (state.earlyEntryRoster || []).filter((item) => item.id !== row.id);
      saveState();
      renderAll();
    });
    item.append(remove);
  }
  return item;
}

function renderEstateSaleCard(sale) {
  const card = articleEl(`estate-sale-card status-${sale.status || "upcoming"}`);
  const cardLink = linkEl("estate-sale-card-link", sale.url, `Open ${sale.title} on EstateSales.NET`);
  cardLink.setAttribute("aria-label", `Open ${sale.title} on EstateSales.NET`);
  card.append(
    cardLink,
    saleImageEl(sale),
    spanEl("tag sale-card-badge", saleStatusLabel(sale.status)),
    headingEl("h3", sale.title),
    pEl("sale-location", sale.city || "Estate sale"),
    sale.address ? pEl("sale-address", sale.address) : "",
    pEl("sale-date", sale.dateSummary || "Dates on EstateSales.NET"),
    pEl("", sale.hours || "Check official listing for current hours."),
    pEl("", sale.note || "Full photos and final details are on EstateSales.NET."),
    linkEl("btn btn-gold", sale.url, sale.buttonLabel || "Open official listing")
  );
  return card;
}

function saleImageEl(sale) {
  const wrap = divEl("sale-image-wrap");
  if (sale.image) {
    const image = imageEl(sale.image, `${sale.title} main sale photo`);
    if (sale.imagePosition) image.style.objectPosition = sale.imagePosition;
    wrap.append(image);
    if (sale.promoEyebrow || sale.promoHeadline || sale.promoDate) {
      wrap.append(
        divEl("sale-promo-overlay", [
          sale.promoEyebrow ? spanEl("sale-promo-eyebrow", sale.promoEyebrow) : null,
          sale.promoHeadline ? spanEl("sale-promo-headline", sale.promoHeadline) : null,
          sale.promoDate ? spanEl("sale-promo-date", sale.promoDate) : null
        ])
      );
    }
  } else {
    wrap.append(
      imageEl("assets/img/placeholder-furniture.svg", ""),
      spanEl("sale-image-missing", "Add main sale photo")
    );
  }
  if (["ended", "past"].includes(sale.status)) {
    wrap.append(spanEl("sale-ended-ribbon", "ENDED"));
  }
  return wrap;
}

function completeEndedEstateSale(sale) {
  if (!["upcoming", "live"].includes(sale.status)) return sale;
  const match = String(sale.dateSummary || "").match(/^([A-Z][a-z]{2})\s+(\d{1,2})(?:[-–](?:([A-Z][a-z]{2})\s+)?(\d{1,2}))?,?\s+(\d{4})/);
  if (!match) return sale;
  const months = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
  const month = months[match[3] || match[1]];
  if (!month) return sale;
  const endDate = match[5] + "-" + month + "-" + (match[4] || match[2]).padStart(2, "0");
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date()).map((part) => [part.type, part.value]));
  const today = parts.year + "-" + parts.month + "-" + parts.day;
  return endDate < today ? { ...sale, status: "completed", note: "This estate sale is complete. Open the official EstateSales.NET listing for archived photos and details.", buttonLabel: "Open archived listing" } : sale;
}

function getVisibleEstateSales() {
  return (state.estateSales || [])
    .map(completeEndedEstateSale)
    .filter((sale) => isEstateSalesUrl(sale.url) && !isEndedMonaLakeSaleUrl(sale.url) && !["past", "ended", "canceled"].includes(sale.status))
    .sort((a, b) => saleSortValue(a) - saleSortValue(b));
}

function getPrimaryEstateSaleUrl() {
  const starterSaleUrl = window.VERNS_STARTER_DATA?.settings?.saleUrl || "";
  const starterSale = (state.estateSales || []).find((sale) => normalizeUrlForCompare(sale.url) === normalizeUrlForCompare(starterSaleUrl));
  if (getLiveEstateSaleUrl(starterSaleUrl) && starterSale && ["upcoming", "live"].includes(completeEndedEstateSale(starterSale).status)) {
    return starterSaleUrl;
  }
  return getVisibleEstateSales().find((sale) => ["upcoming", "live"].includes(sale.status))?.url || "";
}

function saleSortValue(sale) {
  const displayOrder = Number(sale.displayOrder);
  if (Number.isFinite(displayOrder)) return displayOrder;
  const statusOrder = {
    live: 0,
    upcoming: 1,
    completed: 2,
    ended: 8
  }[sale.status] ?? 5;
  const match = String(sale.dateSummary || "").match(/([A-Z][a-z]{2})\s+(\d{1,2})(?:-\d{1,2})?,?\s+(\d{4})/);
  const parsed = match ? Date.parse(`${match[1]} ${match[2]}, ${match[3]}`) : NaN;
  const dateValue = Number.isNaN(parsed) ? Date.now() : parsed;
  return (statusOrder * 10000000000000) + dateValue;
}

function isSaleReviewDue(sale) {
  if (!sale.lastReviewed) return true;
  const last = Date.parse(`${sale.lastReviewed}T00:00:00`);
  if (Number.isNaN(last)) return true;
  return Date.now() - last > 24 * 60 * 60 * 1000;
}

function reviewStamp(value) {
  if (!value) return "Needs review";
  const today = new Date().toISOString().slice(0, 10);
  return value === today ? "Checked today" : `Checked ${displayDate(value)}`;
}

function saleStatusLabel(status) {
  return {
    upcoming: "Upcoming",
    live: "Live now",
    completed: "Completed",
    ended: "Sale ended",
    past: "Past",
    canceled: "Canceled"
  }[status] || "Upcoming";
}

function renderClearance() {
  const grid = $("[data-clearance-grid]");
  if (!grid) return;
  const items = state.photoItems.filter((item) => item.category === "clearance");
  grid.replaceChildren(...items.map(renderPublicItemCard));
}

function renderPublicGallery() {
  const grid = $("[data-public-gallery]");
  if (!grid) return;
  renderPhotoCategoryControls();
  const items = state.photoItems
    .filter((item) => item.category !== "clearance")
    .filter((item) => photoItemMatchesFilter(item, publicGalleryFilter));
  const visibleItems = publicGalleryFilter === "all" ? items.slice(0, PUBLIC_GALLERY_ALL_LIMIT) : items;
  grid.classList.toggle("is-expanded-category", publicGalleryFilter !== "all");
  grid.replaceChildren(...(visibleItems.length ? visibleItems.map(renderPublicItemCard) : [renderComingSoonCategoryCard(getPhotoCategory(publicGalleryFilter))]));
  const note = $("[data-photo-result-note]");
  if (!note) return;
  const active = getPhotoCategory(publicGalleryFilter);
  const activeLabel = publicGalleryFilter === "all" ? "All categories" : active.label;
  const visibleCount = visibleItems.length;
  if (!items.length) {
    note.textContent = `No floor peeks in ${activeLabel}.`;
  } else if (publicGalleryFilter === "all") {
    note.textContent = `Showing ${visibleCount}${items.length > visibleCount ? ` of ${items.length}` : ""} floor peeks. Pick a category to open more photos.`;
  } else {
    note.textContent = `Showing all ${visibleCount} floor peek${visibleCount === 1 ? "" : "s"} in ${activeLabel}.`;
  }
}

function renderPublicItemCard(item) {
  const card = articleEl("item-card");
  const itemType = photoItemType(item);
  const category = getPhotoCategory(itemType);
  const linksToCategory = publicGalleryFilter === "all" && item.category !== "clearance" && category?.value && category.value !== "all";
  const categoryLabel = photoItemTypeLabel(item);
  const title = item.title || categoryLabel;
  const displayTitle = normalizeCardTitle(title) === normalizeCardTitle(categoryLabel)
    ? "Floor photo"
    : title;
  if (linksToCategory) {
    card.classList.add("is-category-link");
    card.dataset.photoCardFilter = category.value;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${category.label} floor photos`);
    card.title = `Open ${category.label} floor photos`;
    card.addEventListener("click", () => setPhotoFilter(category.value));
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      setPhotoFilter(category.value);
    });
  }
  card.append(
    itemImageWithOverlay(item),
    divEl("meta-line", [spanEl("tag", categoryLabel), item.price && item.category !== "clearance" ? pEl("price", item.price) : document.createTextNode("")]),
    headingEl("h3", displayTitle),
    pEl("", item.note || item.tag || "")
  );
  if (linksToCategory) {
    card.append(spanEl("card-category-link", `View ${category.label}`));
  }
  return card;
}

function normalizeCardTitle(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function renderComingSoonCategoryCard(category) {
  const card = articleEl("item-card coming-soon-card");
  const label = category?.label || "Floor photos";
  card.append(
    divEl("item-image-wrap coming-soon-image", [
      spanEl("coming-soon-mark", "+")
    ]),
    divEl("meta-line", [spanEl("tag", label)]),
    headingEl("h3", `${label} coming soon`),
    pEl("", "More floor photos will be added here as staff tags new items.")
  );
  return card;
}

function renderPhotoCategoryControls() {
  const heading = $("[data-photo-chip-heading]");
  if (heading) heading.textContent = photoCategoriesExpanded ? "All categories" : "Popular categories";

  const buttonWrap = $("[data-photo-category-buttons]");
  if (!buttonWrap) return;
  const visibleCategoryValues = photoCategoriesExpanded
    ? PHOTO_CATEGORY_FILTERS.filter((category) => category.value !== "all").map((category) => category.value)
    : collapsedPhotoCategoryValues();
  const buttons = visibleCategoryValues.map((value) => {
    const category = getPhotoCategory(value);
    const button = document.createElement("button");
    button.className = `photo-category-button${category.value === publicGalleryFilter ? " is-active" : ""}`;
    button.type = "button";
    button.dataset.photoFilter = category.value;
    button.setAttribute("aria-pressed", String(category.value === publicGalleryFilter));
    button.title = `Show ${category.label}`;
    button.addEventListener("click", () => setPhotoFilter(category.value));
    if (category.value === publicGalleryFilter) button.append(spanEl("selected-mark", "✓"));
    button.append(spanEl("", category.label));
    return button;
  });
  const moreButton = document.createElement("button");
  moreButton.className = "photo-category-button more-category-button";
  moreButton.type = "button";
  moreButton.dataset.photoFilter = "more";
  moreButton.setAttribute("aria-expanded", String(photoCategoriesExpanded));
  moreButton.textContent = photoCategoriesExpanded ? "Show fewer" : "More categories +";
  moreButton.addEventListener("click", () => {
    photoCategoriesExpanded = !photoCategoriesExpanded;
    renderPublicGallery();
  });
  buttonWrap.replaceChildren(...buttons, moreButton);
}

function collapsedPhotoCategoryValues() {
  const values = [...POPULAR_PHOTO_FILTERS];
  if (publicGalleryFilter !== "all" && !values.includes(publicGalleryFilter)) {
    values.splice(values.length - 1, 0, publicGalleryFilter);
  }
  return values;
}

function photoItemMatchesFilter(item, filter) {
  if (filter === "all") return true;
  return photoItemType(item) === filter;
}

function photoItemType(item) {
  if (isPhotoItemType(item.itemType)) return item.itemType;
  const haystack = [item.title, item.tag, item.note, item.category].filter(Boolean).join(" ").toLowerCase();
  const match = PHOTO_CATEGORY_FILTERS.find((category) => {
    if (category.value === "all") return false;
    return category.keywords.some((keyword) => haystack.includes(keyword));
  });
  return match?.value || "homegoods";
}

function photoItemTypeLabel(item) {
  return getPhotoCategory(photoItemType(item))?.label || "Floor photo";
}

function getPhotoCategory(value) {
  return PHOTO_CATEGORY_FILTERS.find((category) => category.value === value) || PHOTO_CATEGORY_FILTERS[0];
}

function isPhotoItemType(value) {
  return PHOTO_CATEGORY_FILTERS.some((category) => category.value === value && category.value !== "all");
}

function itemImageWithOverlay(item) {
  const wrap = divEl("item-image-wrap");
  wrap.append(imageEl(item.image || "assets/img/placeholder-furniture.svg", item.title));
  if (item.category === "clearance" && (item.price || item.tag)) {
    wrap.append(
      divEl("price-overlay public-price-overlay", [
        strongEl(item.price || "Sale"),
        spanEl("", item.tag || "Last Chance")
      ])
    );
  }
  return wrap;
}

function bindPricingTool() {
  const form = $("[data-pricing-form]");
  if (!form) return;

  form.photo?.addEventListener("change", () => updatePricingPhotoPreview(form));
  form.destination?.addEventListener("change", () => updatePricingOverlayPreview(form));
  form.clearancePrice?.addEventListener("input", () => updatePricingOverlayPreview(form));
  $("[data-price-photo-ai]")?.addEventListener("click", () => pricePhotoWithAi(form));
  $("[data-suggest-price]")?.addEventListener("click", () => fillSuggestedPrices(form));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    fillSuggestedPrices(form, false);
    const data = Object.fromEntries(new FormData(form));
    const uploaded = pricingPhotoDataUrl || (await firstFileToDataUrl(form.photo?.files || []));
    const item = {
      id: createId("price"),
      name: data.name.trim(),
      category: data.category,
      condition: data.condition,
      marketValue: data.marketValue.trim(),
      retailValue: data.retailValue.trim(),
      storePrice: data.storePrice.trim(),
      marketPrice: data.marketPrice.trim(),
      clearancePrice: data.clearancePrice.trim(),
      notes: data.notes.trim(),
      status: data.status,
      employee: employeeNameForSave(data.employee),
      destination: data.destination,
      image: uploaded,
      ai: pricingAiSuggestion,
      createdAt: new Date().toISOString()
    };
    state.pricedItems.unshift(item);
    publishPricedItem(item, data.destination);
    saveState();
    form.reset();
    form.category.value = "furniture";
    form.condition.value = "good";
    form.destination.value = "sales-floor";
    pricingPhotoDataUrl = "";
    pricingAiSuggestion = null;
    resetPricingPhotoPreview();
    renderAll();
  });
}

function renderVisitHours(hoursText) {
  const hoursWrap = $("[data-business-hours-full]");
  if (!hoursWrap) return;

  const normalized = String(hoursText || "").replace(/\s+/g, " ");
  if (/every day|daily/i.test(normalized) && /9\s*(AM)?-?5\s*PM/i.test(normalized)) {
    hoursWrap.replaceChildren(
      hoursChipEl("hours-everyday", "Every day", "9 AM-5 PM")
    );
    return;
  }
  if (/Mon-Fri/i.test(normalized) && /Sat/i.test(normalized) && /Sun/i.test(normalized)) {
    hoursWrap.replaceChildren(
      hoursChipEl("hours-weekday", "Monday-Friday", "10 AM-4 PM"),
      hoursChipEl("hours-saturday", "Saturday", "9 AM-4 PM"),
      hoursChipEl("hours-sunday", "Sunday", "Closed")
    );
    return;
  }

  hoursWrap.textContent = hoursText || "";
}

function hoursChipEl(className, day, time) {
  const chip = document.createElement("span");
  chip.className = `hours-chip ${className}`;
  chip.append(spanEl("hours-day", day), spanEl("hours-time", time));
  return chip;
}

async function updatePricingPhotoPreview(form) {
  const [file] = Array.from(form.photo?.files || []);
  if (!file) {
    resetPricingPhotoPreview();
    return;
  }
  pricingPhotoDataUrl = await fileToDataUrl(file);
  const preview = $("[data-pricing-preview-image]");
  const wrap = preview?.closest(".pricing-photo-preview");
  if (wrap) wrap.classList.remove("is-empty");
  if (preview) {
    preview.hidden = false;
    preview.src = pricingPhotoDataUrl;
    preview.alt = file.name || "Selected pricing item preview";
  }
  setPricingPhotoActionVisible(true);
  updatePricingOverlayPreview(form);
  window.setTimeout(scrollPricingPreviewIntoView, 120);
}

function resetPricingPhotoPreview() {
  const preview = $("[data-pricing-preview-image]");
  if (preview) {
    preview.removeAttribute("src");
    preview.alt = "Selected pricing item preview";
    preview.hidden = true;
    const wrap = preview.closest(".pricing-photo-preview");
    if (wrap) wrap.classList.add("is-empty");
  }
  stopPricingScanCountdown();
  setPricingPhotoActionVisible(false);
  const status = $("[data-pricing-ai-status]");
  if (status) status.textContent = "Take a picture, then let AI fill the form.";
  const overlay = $("[data-pricing-clearance-overlay]");
  if (overlay) overlay.hidden = true;
}

function updatePricingOverlayPreview(form) {
  const overlay = $("[data-pricing-clearance-overlay]");
  if (!overlay || !form) return;
  const shouldShow = form.destination?.value === "clearance" && Boolean(form.clearancePrice?.value?.trim());
  overlay.hidden = !shouldShow;
  $("[data-pricing-overlay-price]").textContent = form.clearancePrice.value.trim() || "Sale";
}

function pricingPreviewHasPhoto() {
  const preview = $("[data-pricing-preview-image]");
  return Boolean(preview && !preview.hidden && preview.getAttribute("src"));
}

function setPricingPhotoActionVisible(visible) {
  const button = $("[data-price-photo-ai]");
  if (!button) return;
  button.hidden = !visible;
  button.disabled = !visible || Boolean(pricingScanTimer);
}

function setPricingPhotoScanning(isScanning) {
  const wrap = $(".pricing-photo-preview");
  const overlay = $("[data-pricing-scan-overlay]");
  if (wrap) wrap.classList.toggle("is-scanning", isScanning);
  if (overlay) overlay.hidden = !isScanning;
  setPricingPhotoActionVisible(!isScanning && pricingPreviewHasPhoto());
}

function scrollPricingPreviewIntoView() {
  const preview = $(".pricing-photo-preview");
  if (!preview || typeof preview.scrollIntoView !== "function") return;
  preview.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
}

async function pricePhotoWithAi(form) {
  const status = $("[data-pricing-ai-status]");
  const [file] = Array.from(form.photo?.files || []);
  if (pricingScanTimer) return;
  if (!file) {
    if (status) status.textContent = "Take or choose a photo first.";
    form.photo?.focus();
    return;
  }

  startPricingScanCountdown(status);
  const endpoint = state.settings.aiEndpoint || "/api/price-photo";
  const endpointWarning = aiEndpointWarning(endpoint);
  if (endpointWarning) {
    const fallback = localPricingSuggestion({
      hint: form.hint.value,
      category: form.category.value,
      condition: form.condition.value
    });
    pricingAiSuggestion = {
      ...fallback,
      source: "local-fallback",
      notes: endpointWarning,
      priceBasis: "Local fallback because the AI endpoint is not reachable from this page."
    };
    applyPricingSuggestion(form, pricingAiSuggestion);
    stopPricingScanCountdown();
    status.textContent = endpointWarning;
    return;
  }

  const payload = new FormData();
  payload.append("hint", form.hint.value.trim());
  payload.append("category", form.category.value);
  payload.append("condition", form.condition.value);
  payload.append("thriftMarkdownPercent", String(state.settings.thriftMarkdownPercent ?? 50));
  payload.append("marketplacePercent", String(state.settings.marketplacePercent ?? 90));
  payload.append("clearanceMarkdownPercent", String(state.settings.clearanceMarkdownPercent ?? 75));
  payload.append("defaultPricingBasis", state.settings.defaultPricingBasis || "market");

  try {
    const uploadImage = await fileToUploadImage(file);
    payload.append("images", uploadImage.blob, uploadImage.filename);
    const response = await fetch(endpoint, { method: "POST", body: payload });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "AI pricing failed. Try one clear photo.");
    }
    pricingAiSuggestion = data.result || data;
    applyPricingSuggestion(form, pricingAiSuggestion);
    status.textContent = pricingAiSuggestion.source === "fallback"
      ? backendFallbackMessage(pricingAiSuggestion)
      : "AI price added. Staff should verify condition before tagging.";
  } catch (error) {
    const fallback = localPricingSuggestion({
      hint: form.hint.value,
      category: form.category.value,
      condition: form.condition.value
    });
    const message = readableAiPricingError(error);
    pricingAiSuggestion = {
      ...fallback,
      source: "local-fallback",
      notes: message,
      priceBasis: "Local fallback because the AI endpoint did not answer."
    };
    applyPricingSuggestion(form, pricingAiSuggestion);
    status.textContent = message;
  } finally {
    stopPricingScanCountdown();
  }
}

function startPricingScanCountdown(status) {
  stopPricingScanCountdown();
  setPricingPhotoScanning(true);
  const countdown = $("[data-pricing-scan-countdown]");
  const copy = $("[data-pricing-scan-copy]");
  let remaining = 10;
  const render = () => {
    if (countdown) countdown.textContent = String(remaining);
    if (copy) {
      copy.textContent = remaining >= 0
        ? "AI is checking the item and shelf price."
        : "Still working. Keep this open.";
    }
    if (status) {
      status.textContent = remaining >= 0
        ? `Scanning photo... ${remaining}`
        : `Still scanning... ${remaining}`;
    }
    remaining -= 1;
  };
  render();
  pricingScanTimer = window.setInterval(render, 1000);
}

function stopPricingScanCountdown() {
  if (pricingScanTimer) window.clearInterval(pricingScanTimer);
  pricingScanTimer = null;
  setPricingPhotoScanning(false);
}

function aiEndpointWarning(endpoint) {
  if (window.location.protocol === "file:" && String(endpoint || "").startsWith("/")) {
    return "AI pricing needs the Vern server link, not the raw file. Local fallback filled the form for now.";
  }
  return "";
}

function readableAiPricingError(error) {
  const message = String(error?.message || "");
  if (/Failed to fetch|NetworkError|Load failed/i.test(message)) {
    return "AI pricing could not reach the Vern server. Local fallback filled the form for now.";
  }
  if (/not found|404/i.test(message)) {
    return "AI pricing is not available on this page link yet. Local fallback filled the form for now.";
  }
  if (/OPENAI_API_KEY/i.test(message)) {
    return "The Vern server is running, but the AI key is not configured there. Local fallback filled the form for now.";
  }
  if (/timed out|timeout|AbortError/i.test(message)) {
    return "AI pricing timed out. Local fallback filled the form; try one clear photo again.";
  }
  return message || "AI pricing was unavailable. Local fallback filled the form for now.";
}

function backendFallbackMessage(suggestion) {
  if (/OPENAI_API_KEY/i.test(suggestion.notes || "")) {
    return "The Vern server is running, but the AI key is not configured there. Local fallback filled the form.";
  }
  if (/unreadable|Retake|No readable image|unsupported|format/i.test(`${suggestion.notes || ""} ${suggestion.priceBasis || ""}`)) {
    return "The photo format was not readable. A safe starting price filled in; try a camera photo or JPG if it looks off.";
  }
  if (/timed out|failed|rejected|Unexpected|JSON|parse/i.test(`${suggestion.notes || ""} ${suggestion.priceBasis || ""}`)) {
    return "AI could not finish that scan. A safe starting price filled in; add a brand, tag, or model hint and try again when needed.";
  }
  return "AI filled a safe starting estimate. Staff should verify before tagging.";
}

function applyPricingSuggestion(form, suggestion) {
  const itemName = clarifyPricingItemName(suggestion, form.name?.value);
  const normalizedCategory = normalizePricingCategory(
    suggestion.category,
    itemName,
    suggestion.itemName,
    suggestion.title,
    suggestion.marketplaceTitle,
    suggestion.notes,
    form.hint?.value
  );
  if (normalizedCategory) suggestion.category = normalizedCategory;
  form.name.value = itemName || "Estate sale warehouse item";
  if (normalizedCategory && window.VERNS_PRICE_GUIDE[normalizedCategory]) form.category.value = normalizedCategory;
  if (suggestion.condition) form.condition.value = normalizedConditionValue(suggestion.condition);
  form.marketValue.value = moneyValue(suggestion.marketValue || suggestion.likelySellingPrice || suggestion.estimatedHigh);
  form.retailValue.value = moneyValue(suggestion.retailValue || suggestion.originalRetailValue);
  form.storePrice.value = moneyValue(suggestion.storePrice);
  form.marketPrice.value = moneyValue(suggestion.marketplacePrice || suggestion.marketPrice);
  form.clearancePrice.value = moneyValue(suggestion.clearancePrice);
  form.notes.value = [
    suggestion.notes,
    suggestion.priceBasis ? `Basis: ${suggestion.priceBasis}` : "",
    suggestion.confidence ? `Confidence: ${suggestion.confidence}` : ""
  ].filter(Boolean).join("\n");
  updatePricingOverlayPreview(form);
}

function clarifyPricingItemName(suggestion = {}, fallbackName = "") {
  const fields = [
    suggestion.itemName,
    suggestion.title,
    suggestion.marketplaceTitle,
    suggestion.marketplaceDescription,
    suggestion.notes,
    suggestion.priceBasis,
    fallbackName
  ];
  const joined = fields.filter(Boolean).join(" ");
  const mediaFormat = mediaFormatFromText(joined);
  const current = String(suggestion.itemName || suggestion.title || fallbackName || "").trim();
  if (!mediaFormat) return current.slice(0, 90);

  const candidate = [
    suggestion.itemName,
    suggestion.title,
    suggestion.marketplaceTitle,
    fallbackName
  ].map((value) => cleanMediaCandidateName(value, mediaFormat))
    .find((value) => value && !isVagueMediaName(value, mediaFormat));

  if (candidate) {
    return nameIncludesMediaFormat(candidate, mediaFormat)
      ? candidate.slice(0, 90)
      : `${candidate} ${mediaFormat}`.slice(0, 90);
  }

  const extractedTitle = extractMediaTitle(joined);
  if (extractedTitle) return `${extractedTitle} ${mediaFormat}`.slice(0, 90);

  if (current && !isVagueMediaName(current, mediaFormat)) {
    return nameIncludesMediaFormat(current, mediaFormat)
      ? current.slice(0, 90)
      : `${current} ${mediaFormat}`.slice(0, 90);
  }
  return `${mediaFormat} media item`.slice(0, 90);
}

function cleanMediaCandidateName(value, mediaFormat) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const extractedTitle = extractMediaTitle(raw);
  if (extractedTitle) return `${extractedTitle} ${mediaFormat}`;
  return raw
    .replace(/\s+-\s+Vern'?s Estate Sale Warehouse.*$/i, "")
    .replace(/\bVern'?s Estate Sale Warehouse\b/gi, "")
    .replace(/\s+/g, " ")
    .replace(/^["'\u201c\u201d\s]+|["'\u201c\u201d.\s]+$/g, "")
    .trim()
    .slice(0, 90);
}

function mediaFormatFromText(text) {
  const value = String(text || "").toLowerCase();
  if (/\bblu[-\s]?ray\b/.test(value)) return "Blu-ray";
  if (/\bdvd\b/.test(value)) return "DVD";
  if (/\b(cd|compact disc)\b/.test(value)) return "CD";
  if (/\bvhs\b/.test(value)) return "VHS";
  if (/\b(vinyl|record|lp)\b/.test(value)) return "Vinyl record";
  if (/\b(xbox|playstation|ps[1-5]?|nintendo|wii|switch|gamecube|video game)\b/.test(value)) return "Video game";
  if (/\b(book|novel|hardcover|paperback)\b/.test(value)) return "Book";
  return "";
}

function extractMediaTitle(text) {
  const source = String(text || "");
  const patterns = [
    /\b(?:dvd|cd|blu[-\s]?ray|vhs|record|vinyl|book|game|video game)\s+(?:titled|title|called|named)\s+["'\u201c\u201d]?([^"'\u201c\u201d.,;\n]{2,80})/i,
    /\b(?:titled|title|called|named)\s+["'\u201c\u201d]?([^"'\u201c\u201d.,;\n]{2,80})["'\u201c\u201d]?\s+(?:dvd|cd|blu[-\s]?ray|vhs|record|vinyl|book|game|video game)\b/i,
    /\b["\u201c]([^"\u201d]{2,80})["\u201d]\s+(?:dvd|cd|blu[-\s]?ray|vhs|record|vinyl|book|game|video game)\b/i,
    /\b(?:dvd|cd|blu[-\s]?ray|vhs|record|vinyl|book|game|video game)\s+["\u201c]([^"\u201d]{2,80})["\u201d]/i
  ];
  for (const pattern of patterns) {
    const match = source.match(pattern);
    if (match?.[1]) return displayTitleCase(cleanExtractedMediaTitle(match[1]));
  }
  return "";
}

function cleanExtractedMediaTitle(value) {
  const cleaned = String(value || "")
    .replace(/\b(condition|basis|confidence|category|market|retail|price|value|notes?)\b.*$/i, "")
    .replace(/\b(dvd|cd|blu[-\s]?ray|vhs|record|vinyl|book|game|video game)\b.*$/i, "")
    .replace(/^[:\-\u2013\u2014\s]+|[:\-\u2013\u2014."'\u201c\u201d\s]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.split(/\s+/).slice(0, 10).join(" ");
}

function displayTitleCase(value) {
  return String(value || "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (/^[A-Z0-9&'-]{2,}$/.test(word) ? word : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()))
    .join(" ");
}

function isVagueMediaName(name, mediaFormat) {
  const lower = String(name || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
  if (!lower) return true;
  if (/^(dvd|dvd disc|disc|cd|cd disc|compact disc|movie|film|blu ray|blu-ray|vhs|vhs tape|record|vinyl|vinyl record|book|media|video game|game|case)$/i.test(lower)) {
    return true;
  }
  const stripped = lower
    .replace(/\b(dvd|cd|compact|disc|movie|film|blu|ray|blu-ray|vhs|tape|record|vinyl|book|media|video|game|case|used|estate|sale|warehouse|item)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return stripped.length < 3 && nameIncludesMediaFormat(lower, mediaFormat);
}

function nameIncludesMediaFormat(name, mediaFormat) {
  const lower = String(name || "").toLowerCase();
  if (mediaFormat === "Blu-ray") return /\bblu[-\s]?ray\b/.test(lower);
  if (mediaFormat === "DVD") return /\bdvd\b/.test(lower);
  if (mediaFormat === "CD") return /\b(cd|compact disc)\b/.test(lower);
  if (mediaFormat === "VHS") return /\bvhs\b/.test(lower);
  if (mediaFormat === "Vinyl record") return /\b(vinyl|record|lp)\b/.test(lower);
  if (mediaFormat === "Video game") return /\b(xbox|playstation|ps[1-5]?|nintendo|wii|switch|gamecube|video game|game)\b/.test(lower);
  if (mediaFormat === "Book") return /\b(book|novel|hardcover|paperback)\b/.test(lower);
  return false;
}

function normalizePricingCategory(...values) {
  const direct = String(values[0] || "")
    .trim()
    .toLowerCase()
    .replace(/_/g, "-")
    .replace(/\s*&\s*/g, "-")
    .replace(/\s*\/\s*/g, "-")
    .replace(/\s+/g, "-");
  const directAliases = {
    "home-decor": "decor",
    "home-goods": "homegoods",
    "books-media": "books",
    "media": "books",
    "small-appliances": "appliances",
    "small-appliance": "appliances",
    "kids-baby": "kids",
    "baby": "kids",
    "sporting-goods": "sporting",
    "sports": "sporting",
    "medical-mobility": "medical",
    "mobility": "medical",
    "tools-garage": "tools",
    "garage": "tools",
    "clearance": "scratch-dent",
    "scratch-dent": "scratch-dent",
    "scratch/dent": "scratch-dent",
    "as-is": "scratch-dent",
    "outdoor-garden": "outdoor"
  };
  const directCategory = directAliases[direct] || direct;
  if (window.VERNS_PRICE_GUIDE[directCategory]) return directCategory;

  const text = values.filter(Boolean).join(" ").toLowerCase();
  const rules = [
    { category: "electronics", pattern: /\b(electronics?|radio|stereo|receiver|speaker|subwoofer|turntable|television|tv|camera|lens|vcr|dvd|cd player|laptop|tablet|phone|monitor|printer|console|gaming|remote|amp|amplifier)\b/ },
    { category: "tools", pattern: /\b(tool|tools|drill|saw|wrench|socket|clamp|compressor|ladder|garage|hardware|workbench)\b/ },
    { category: "furniture", pattern: /\b(furniture|dresser|chair|table|cabinet|desk|sofa|couch|shelf|shelves|nightstand|bed|crib)\b/ },
    { category: "lamps", pattern: /\b(lamp|lamps|lighting|light fixture|shade|chandelier|sconce)\b/ },
    { category: "glassware", pattern: /\b(glass|glassware|crystal|vase|goblet|decanter|china|pyrex)\b/ },
    { category: "appliances", pattern: /\b(appliance|appliances|refrigerator|fridge|freezer|washer|dryer|microwave|dehumidifier)\b/ },
    { category: "housewares", pattern: /\b(housewares|dish|dishes|cookware|pan|pot|kitchen|utensil|sewing machine)\b/ },
    { category: "homegoods", pattern: /\b(homegoods|home goods|decor|basket|frame|mirror|art|wall hanging|rug|blanket)\b/ },
    { category: "clothing", pattern: /\b(clothing|clothes|shirt|jacket|coat|shoe|shoes|boots|linen|linens|purse|bag)\b/ },
    { category: "books", pattern: /\b(book|books|record|records|vinyl|dvd|cd|media|magazine)\b/ },
    { category: "exercise", pattern: /\b(exercise|fitness|weights|dumbbell|treadmill|workout|elliptical)\b/ },
    { category: "medical", pattern: /\b(medical|walker|cane|wheelchair|mobility|health|shower chair)\b/ },
    { category: "kids", pattern: /\b(kid|kids|baby|toy|toys|child|children|stroller|crib|high chair)\b/ },
    { category: "clocks", pattern: /\b(clock|clocks|watch|timepiece|mantel clock|wall clock)\b/ },
    { category: "jewelry", pattern: /\b(jewelry|jewellery|necklace|bracelet|ring|earrings|watch|accessories)\b/ },
    { category: "sporting", pattern: /\b(sport|sporting|golf|bike|bicycle|fishing|camping|ball|baseball|hockey|tennis)\b/ },
    { category: "seasonal", pattern: /\b(seasonal|holiday|christmas|halloween|easter|patio|summer|winter)\b/ },
    { category: "auto", pattern: /\b(auto|car|truck|automotive|tire|tires|motor oil|floor mats)\b/ },
    { category: "collectibles", pattern: /\b(collectible|collectibles|vintage|antique|figurine|brass|coin|stamp|memorabilia)\b/ },
    { category: "scratch-dent", pattern: /\b(scratch|dent|as-is|repair|parts|project|needs work|broken)\b/ }
  ];
  return rules.find((rule) => rule.pattern.test(text))?.category || "furniture";
}

function localPricingSuggestion({ hint, category, condition }) {
  const normalizedCategory = normalizePricingCategory(category, hint) || "furniture";
  const guide = window.VERNS_PRICE_GUIDE[normalizedCategory] || window.VERNS_PRICE_GUIDE.furniture;
  const multiplier = window.VERNS_CONDITION_MULTIPLIERS[condition] || 1;
  const low = Math.max(1, Math.round(guide.market[0] * multiplier));
  const high = Math.max(low + 1, Math.round(guide.market[1] * multiplier));
  const marketValue = Math.round((low + high) / 2);
  return buildPricingSuggestion({
    itemName: hint || `${guide.label} item`,
    category: normalizedCategory,
    condition,
    marketValue,
    retailValue: Math.round(marketValue * 1.6),
    confidence: "Low",
    priceBasis: "Local category fallback. Use AI or sold comps when possible.",
    notes: "Fallback price only. Verify item identity, condition, and demand."
  });
}

function buildPricingSuggestion(raw) {
  const category = normalizePricingCategory(raw.category, raw.itemName, raw.notes) || "furniture";
  const marketValue = Number(raw.marketValue || raw.likelySellingPrice || raw.estimatedHigh) || 0;
  const retailValue = Number(raw.retailValue || raw.originalRetailValue) || 0;
  const basisValue = state.settings.defaultPricingBasis === "retail" && retailValue > 0 ? retailValue : marketValue;
  const thriftMarkdown = clampPercent(state.settings.thriftMarkdownPercent, 50);
  const marketplacePercent = clampPercent(state.settings.marketplacePercent, 90, 10, 150);
  const clearanceMarkdown = clampPercent(state.settings.clearanceMarkdownPercent, 75);
  return {
    ...raw,
    category,
    marketValue,
    retailValue,
    storePrice: roundPrice(basisValue * (1 - thriftMarkdown / 100)),
    marketplacePrice: roundPrice(marketValue * (marketplacePercent / 100)),
    clearancePrice: roundPrice(basisValue * (1 - clearanceMarkdown / 100))
  };
}

function publishPricedItem(item, destination) {
  if (!destination || destination === "sales-floor") return;
  const image = item.image || "assets/img/placeholder-furniture.svg";
  if (destination === "marketplace") {
    const guide = window.VERNS_PRICE_GUIDE[item.category] || window.VERNS_PRICE_GUIDE.furniture;
    state.marketplace.unshift({
      id: createId("market"),
      itemName: item.name,
      category: item.category,
      price: item.marketPrice || item.storePrice,
      title: marketplaceListingTitle(guide.titlePrefix, item.name),
      description: marketplaceDescriptionForPricedItem(item),
      employee: item.employee,
      status: "pending",
      postedDate: "",
      soldPrice: "",
      closedDate: "",
      photos: item.image ? [item.image] : [],
      createdAt: new Date().toISOString()
    });
    return;
  }

  const photoCategory = destination === "featured" ? "featured" : destination === "special" ? "special" : destination === "clearance" ? "clearance" : "gallery";
  state.photoItems.unshift({
    id: createId("photo"),
    category: photoCategory,
    itemType: item.category,
    title: item.name,
    price: destination === "clearance" ? item.clearancePrice || item.storePrice : item.storePrice,
    tag: destination === "clearance" ? "Last chance" : destination === "featured" ? "Fresh find" : destination === "special" ? "Warehouse special" : "Floor photo",
    note: item.notes || "Fresh from Vern's Estate Sale Warehouse.",
    employee: item.employee,
    image,
    createdAt: new Date().toISOString()
  });
}

function marketplaceDescriptionForPricedItem(item) {
  return [
    `${item.name} available at Vern's Estate Sale Warehouse.`,
    "",
    `Condition: ${conditionLabel(item.condition)}.`,
    item.notes || "See photos and inspect in person before buying.",
    "Pickup: local warehouse pickup. Availability can change quickly."
  ].join("\n");
}

function fillSuggestedPrices(form, overwrite = true) {
  const category = form.category.value;
  const condition = form.condition.value;
  const guide = window.VERNS_PRICE_GUIDE[category];
  if (!guide) return;
  const multiplier = window.VERNS_CONDITION_MULTIPLIERS[condition] || 1;
  const marketMid = ((guide.market[0] + guide.market[1]) / 2) * multiplier;
  const store = moneyValue(roundPrice(marketMid * (1 - clampPercent(state.settings.thriftMarkdownPercent, 50) / 100)));
  const market = moneyValue(roundPrice(marketMid * (clampPercent(state.settings.marketplacePercent, 90, 10, 150) / 100)));
  const clearance = moneyValue(roundPrice(marketMid * (1 - clampPercent(state.settings.clearanceMarkdownPercent, 75) / 100)));
  if (overwrite || !form.marketValue.value) form.marketValue.value = moneyValue(roundPrice(marketMid));
  if (overwrite || !form.storePrice.value) form.storePrice.value = store;
  if (overwrite || !form.marketPrice.value) form.marketPrice.value = market;
  if (overwrite || !form.clearancePrice.value) form.clearancePrice.value = clearance;
  updatePricingOverlayPreview(form);
}

function priceRange(range, multiplier) {
  const low = Math.max(1, Math.round((range[0] * multiplier) / 5) * 5);
  const high = Math.max(low + 5, Math.round((range[1] * multiplier) / 5) * 5);
  return `$${low}-$${high}`;
}

function renderPricingTable() {
  const body = $("[data-pricing-table]");
  if (!body) return;
  const items = itemsVisibleToCurrentEmployee(state.pricedItems);
  body.replaceChildren(
    ...items.slice(0, 20).map((item) => {
      const row = document.createElement("tr");
      row.append(
        cell(`${item.name}\n${categoryLabel(item.category)} / ${conditionLabel(item.condition)}`),
        cell(item.storePrice),
        cell(item.marketPrice),
        cell(item.status)
      );
      return row;
    })
  );
}

function bindMarketplaceTool() {
  const form = $("[data-marketplace-form]");
  if (!form) return;
  const fields = marketplaceFields(form);

  fields.pricedItem.addEventListener("change", () => hydrateMarketplaceFromPricedItem(form));
  fields.photos.addEventListener("change", () => previewMarketplacePhotos(form));
  $("[data-generate-marketplace]")?.addEventListener("click", () => generateMarketplaceCopy(form));
  $("[data-copy-title]")?.addEventListener("click", (event) => copyField(fields.title, event.currentTarget));
  $("[data-copy-description]")?.addEventListener("click", (event) => copyField(fields.description, event.currentTarget));
  $("[data-copy-price]")?.addEventListener("click", (event) => copyField(fields.price, event.currentTarget));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const photos = await filesToDataUrls(fields.photos.files, 4);
    const listing = {
      id: createId("market"),
      itemName: data.itemName.trim(),
      category: data.category,
      price: data.price.trim(),
      title: data.title.trim(),
      description: data.description.trim(),
      employee: employeeNameForSave(data.employee),
      status: data.status,
      postedDate: data.postedDate,
      soldPrice: data.soldPrice.trim(),
      closedDate: data.closedDate,
      photos,
      createdAt: new Date().toISOString()
    };
    state.marketplace.unshift(listing);
    saveState();
    form.reset();
    $("[data-photo-preview]").replaceChildren();
    renderAll();
  });

  $$("[data-status-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      marketplaceFilter = button.dataset.statusFilter;
      $$("[data-status-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
      renderMarketplaceList();
    });
  });
}

function marketplaceFields(form) {
  const field = (name) => form.elements.namedItem(name);
  return {
    pricedItem: field("pricedItem"),
    itemName: field("itemName"),
    category: field("category"),
    price: field("price"),
    title: field("title"),
    description: field("description"),
    photos: field("photos"),
    employee: field("employee")
  };
}

function hydrateMarketplaceFromPricedItem(form) {
  const fields = marketplaceFields(form);
  const item = state.pricedItems.find((entry) => entry.id === fields.pricedItem.value);
  if (!item) return;
  fields.itemName.value = item.name;
  fields.category.value = item.category;
  fields.price.value = midpointPrice(item.marketPrice) || item.marketPrice;
  fields.employee.value = item.employee || "";
  generateMarketplaceCopy(form);
}

function generateMarketplaceCopy(form) {
  const fields = marketplaceFields(form);
  const name = fields.itemName.value.trim();
  const category = fields.category.value;
  const guide = window.VERNS_PRICE_GUIDE[category] || window.VERNS_PRICE_GUIDE.furniture;
  const cleanName = name || "Estate sale item";
  fields.title.value = marketplaceListingTitle(guide.titlePrefix, cleanName);
  fields.description.value = [
    `${cleanName} available at Vern's Estate Sale Warehouse.`,
    "",
    "Condition: see photos and inspect in person before buying.",
    "Pickup: local warehouse pickup. First come, first served unless staff marks it sold.",
    "Notes: message or stop in for current availability."
  ].join("\n");
  if (!fields.price.value) {
    const range = priceRange(guide.market, 1);
    fields.price.value = midpointPrice(range) || range;
  }
}

function marketplaceListingTitle(prefix, itemName) {
  const cleanPrefix = String(prefix || "").trim();
  const cleanName = String(itemName || "Estate sale item").trim();
  const hasPrefix = cleanPrefix && cleanName.toLowerCase().startsWith(`${cleanPrefix.toLowerCase()} `);
  const title = hasPrefix ? cleanName : `${cleanPrefix} ${cleanName}`.trim();
  return `${title} - Vern's Estate Sale Warehouse`;
}

function midpointPrice(value) {
  const matches = String(value).match(/\d+/g);
  if (!matches || !matches.length) return "";
  const nums = matches.map(Number);
  const average = nums.length > 1 ? Math.round((nums[0] + nums[nums.length - 1]) / 2) : nums[0];
  return `$${average}`;
}

function previewMarketplacePhotos(form) {
  const fields = marketplaceFields(form);
  const wrap = $("[data-photo-preview]");
  wrap.replaceChildren();
  Array.from(fields.photos.files || [])
    .slice(0, 4)
    .forEach((file) => {
      const img = document.createElement("img");
      img.alt = file.name;
      img.src = URL.createObjectURL(file);
      wrap.append(img);
    });
}

function renderPricedItemSelect() {
  const select = $("[data-priced-item-select]");
  if (!select) return;
  select.replaceChildren(optionEl("", "Choose saved item or type below"));
  itemsVisibleToCurrentEmployee(state.pricedItems).slice(0, 80).forEach((item) => {
    select.append(optionEl(item.id, `${item.name} - ${item.marketPrice}`));
  });
}

function renderMarketplaceList() {
  const list = $("[data-marketplace-list]");
  if (!list) return;
  const scopedItems = itemsVisibleToCurrentEmployee(state.marketplace);
  const items = marketplaceFilter === "all" ? scopedItems : scopedItems.filter((item) => item.status === marketplaceFilter);
  if (!items.length) {
    list.replaceChildren(pEl("", "No Marketplace items in this view yet."));
    return;
  }
  list.replaceChildren(
    ...items.map((item) => {
      const activity = activityItem(item.title, [
        `${item.price} · ${statusLabel(item.status)}`,
        `Employee: ${item.employee || "Not set"}`,
        `Posted: ${item.postedDate || "Not posted"} · Closed: ${item.closedDate || "Open"}`
      ]);
      if (item.photos?.[0]) {
        activity.prepend(imageEl(item.photos[0], item.title, "activity-thumb"));
      }
      activity.append(miniActions(item.id, "marketplace"));
      return activity;
    })
  );
}

function bindDashboardTool() {
  const form = $("[data-timeoff-form]");
  const staffNameInput = $("[data-staff-name]");

  if (staffNameInput) {
    const savedName = currentEmployeeName() || localStorage.getItem(STAFF_NAME_KEY) || "";
    staffNameInput.value = savedName;
    staffNameInput.dataset.previousName = savedName;
    syncTimeoffEmployeeFromStaffName(form, savedName);
    staffNameInput.addEventListener("input", () => {
      const previousName = staffNameInput.dataset.previousName || "";
      const name = staffNameInput.value.trim();
      localStorage.setItem(STAFF_NAME_KEY, name);
      syncTimeoffEmployeeFromStaffName(form, name, previousName);
      staffNameInput.dataset.previousName = name;
      renderDashboard();
    });
  }

  $$("[data-staff-view]").forEach((button) => {
    button.addEventListener("click", () => setStaffDashboardView(button.dataset.staffView));
  });

  $("[data-manager-unlock]")?.addEventListener("click", () => {
    const code = $("[data-manager-code]")?.value || "";
    if (code === MANAGER_PASSCODE && isManagerSignedIn()) {
      sessionStorage.setItem(MANAGER_SESSION_KEY, "yes");
      unlockManagerDashboard();
      renderDashboard();
    } else {
      const message = $("[data-manager-message]");
      if (message) message.textContent = "Manager view is for Mike or Vern logins.";
    }
  });

  if (isManagerSignedIn()) unlockManagerDashboard();

  if (!form) {
    renderDashboard();
    return;
  }

  updateTimeoffSendLinks(form);
  ["input", "change"].forEach((eventName) => {
    form.addEventListener(eventName, () => updateTimeoffSendLinks(form));
  });

  $("[data-timeoff-email]")?.addEventListener("click", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }
    const href = timeoffEmailHref(form);
    if (!href) {
      setTimeoffSendStatus("Add Vern's email in Settings first.");
      updateTimeoffSendLinks(form);
      return;
    }
    setTimeoffSendStatus("Opening email...");
    window.location.href = href;
  });

  $("[data-timeoff-sms]")?.addEventListener("click", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }
    const href = timeoffSmsHref(form);
    if (!href) {
      setTimeoffSendStatus("Add Vern's phone in Settings first.");
      updateTimeoffSendLinks(form);
      return;
    }
    setTimeoffSendStatus("Opening text message...");
    window.location.href = href;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveTimeoffRequest(form);
  });
}

function syncTimeoffEmployeeFromStaffName(form, name, previousName = "") {
  const employee = form?.elements?.namedItem("employee");
  if (!employee) return;
  if (!employee.value || employee.value.trim() === previousName) employee.value = name;
}

function setStaffDashboardView(view) {
  if (view === "manager" && !isManagerSignedIn()) view = "mine";
  $$("[data-staff-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.staffView === view);
  });
  $$("[data-staff-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.staffPanel === view);
  });
  if (view === "manager" && isManagerSignedIn()) unlockManagerDashboard();
  renderDashboard();
}

function unlockManagerDashboard() {
  const gate = $("[data-manager-gate]");
  const dashboard = $("[data-manager-dashboard]");
  const message = $("[data-manager-message]");
  if (gate) gate.hidden = true;
  if (dashboard) dashboard.hidden = false;
  if (message) message.textContent = "";
}

function saveTimeoffRequest(form) {
  const data = Object.fromEntries(new FormData(form));
  state.timeoff.unshift({
    id: createId("time"),
    employee: employeeNameForSave(data.employee),
    start: data.start,
    end: data.end,
    notes: data.notes.trim(),
    status: "requested",
    createdAt: new Date().toISOString()
  });
  saveState();
  form.reset();
  syncTimeoffEmployeeFromStaffName(form, dashboardStaffName());
  updateTimeoffSendLinks(form);
  setTimeoffSendStatus("Saved locally. Use Email or Text to send it to Vern.");
  renderDashboard();
}

function dashboardStaffName() {
  return (currentEmployeeName() || $("[data-staff-name]")?.value || localStorage.getItem(STAFF_NAME_KEY) || "").trim();
}

function updateTimeoffSendLinks(form) {
  if (!form) return;
  const email = managerEmailAddress();
  const phone = managerPhoneDigits();
  const emailButton = $("[data-timeoff-email]");
  const smsButton = $("[data-timeoff-sms]");
  if (emailButton) {
    emailButton.dataset.sendHref = timeoffEmailHref(form);
    emailButton.classList.toggle("is-disabled", !email);
    emailButton.setAttribute("aria-disabled", email ? "false" : "true");
  }
  if (smsButton) {
    smsButton.dataset.sendHref = timeoffSmsHref(form);
    smsButton.classList.toggle("is-disabled", !phone);
    smsButton.setAttribute("aria-disabled", phone ? "false" : "true");
  }
}

function timeoffEmailHref(form) {
  const email = managerEmailAddress();
  if (!email || !form) return "";
  const data = Object.fromEntries(new FormData(form));
  const subject = encodeURIComponent(`Time off request - ${data.employee || "Employee"}`);
  const body = encodeURIComponent(timeoffRequestMessage(data));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

function timeoffSmsHref(form) {
  const phone = managerPhoneDigits();
  if (!phone || !form) return "";
  const data = Object.fromEntries(new FormData(form));
  const body = encodeURIComponent(timeoffRequestMessage(data));
  return `sms:${phone}?&body=${body}`;
}

function timeoffRequestMessage(data) {
  return [
    "Time off request",
    `Employee: ${data.employee || ""}`,
    `Dates: ${data.start || ""} to ${data.end || ""}`,
    `Notes: ${data.notes || ""}`,
    "",
    "Sent from Vern's staff tools."
  ].join("\n");
}

function managerPhoneDigits() {
  return String(state.settings.phone || "").replace(/\D/g, "");
}

function managerEmailAddress() {
  return String(state.settings.email || "").trim();
}

function setTimeoffSendStatus(message) {
  const status = $("[data-timeoff-send-status]");
  if (status) status.textContent = message;
}

function bindCalendarTool() {
  const form = $("[data-calendar-form]");
  if (!form) return;
  form.date.value = form.date.value || todayIsoDate();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    state.calendarEvents.unshift({
      id: createId("calendar"),
      title: data.title.trim(),
      date: data.date,
      startTime: data.startTime,
      endTime: data.endTime,
      type: data.type,
      status: data.status,
      location: data.location.trim(),
      employee: employeeNameForSave(data.employee),
      notes: data.notes.trim(),
      createdAt: new Date().toISOString()
    });
    saveState();
    form.reset();
    form.date.value = todayIsoDate();
    renderAll();
  });
}

function renderCalendarEvents() {
  const list = $("[data-calendar-list]");
  if (!list) return;
  const events = [...(state.calendarEvents || [])].sort((a, b) => calendarSortValue(a) - calendarSortValue(b));
  if (!events.length) {
    list.replaceChildren(pEl("", "No calendar items yet."));
    return;
  }
  list.replaceChildren(
    ...events.map((item) => {
      const activity = activityItem(item.title || "Calendar item", [
        `${formatCalendarDate(item.date)} · ${formatTimeRange(item)}`,
        `${calendarTypeLabel(item.type)} · ${calendarStatusLabel(item.status)} · ${item.location || "Location not set"}`,
        [item.notes, item.employee ? `Added by ${item.employee}` : ""].filter(Boolean).join(" · ") || "No notes"
      ]);
      activity.classList.add("calendar-event");
      activity.dataset.calendarStatus = item.status || "upcoming";
      activity.append(miniActions(item.id, "calendarEvents"));
      return activity;
    })
  );
}

function calendarSortValue(item) {
  return Date.parse(`${item.date || "9999-12-31"}T${item.startTime || "23:59"}`) || Number.MAX_SAFE_INTEGER;
}

function formatCalendarDate(value) {
  const parsed = Date.parse(`${value}T00:00:00`);
  if (Number.isNaN(parsed)) return value || "Date not set";
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(new Date(parsed));
}

function formatTimeRange(item) {
  const start = formatTimeValue(item.startTime);
  const end = formatTimeValue(item.endTime);
  if (start && end) return `${start}-${end}`;
  return start || end || "Time not set";
}

function formatTimeValue(value) {
  const match = String(value || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return "";
  const date = new Date();
  date.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
}

function calendarTypeLabel(type) {
  return {
    sale: "Sale day",
    setup: "Setup / staging",
    pickup: "Pickup window",
    staff: "Staff note",
    closed: "Closed date"
  }[type] || "Calendar";
}

function calendarStatusLabel(status) {
  return {
    upcoming: "Upcoming",
    confirmed: "Confirmed",
    completed: "Completed",
    canceled: "Canceled"
  }[status] || "Upcoming";
}

function renderDashboard() {
  renderStaffOwnDashboard();
  renderManagerDashboard();
  renderTimeoffList();
  updateTimeoffSendLinks($("[data-timeoff-form]"));
}

function renderStaffOwnDashboard() {
  const summary = $("[data-staff-my-summary]");
  const activity = $("[data-staff-my-activity]");
  if (!summary || !activity) return;

  const employee = dashboardStaffName();
  if (!employee) {
    summary.replaceChildren(staffEmptyNote("Enter your name above to see your own work."));
    activity.replaceChildren();
    return;
  }

  const rows = employeeProductionRows(employee);
  const counts = employeeProductionCounts(employee);
  summary.replaceChildren(
    miniStat("Priced", counts.priced),
    miniStat("Marketplace", counts.marketplace),
    miniStat("Photos", counts.photos),
    miniStat("Time off", counts.timeoff),
    miniStat("Calendar", counts.calendar)
  );
  activity.replaceChildren(
    ...(rows.length
      ? rows.slice(0, 8).map(staffActivityRow)
      : [staffEmptyNote("No saved work for this name yet.")])
  );
}

function renderManagerDashboard() {
  const stats = $("[data-dashboard-stats]");
  const roster = $("[data-employee-activity]");
  const detail = $("[data-manager-employee-detail]");
  if (!stats || !roster || !detail) return;
  if (!isManagerSignedIn()) {
    stats.replaceChildren();
    roster.replaceChildren(staffEmptyNote("Manager view is available to Mike or Vern logins."));
    detail.replaceChildren(headingEl("h3", "Manager only"), pEl("", "Log in as Mike or Vern to see employee production."));
    return;
  }

  const names = employeeNames();
  const counts = {
    Staff: names.length,
    Priced: state.pricedItems.length,
    Marketplace: state.marketplace.length,
    Photos: state.photoItems.filter((item) => item.employee).length,
    "Time off": state.timeoff.length,
    Calendar: state.calendarEvents.length
  };
  stats.replaceChildren(...Object.entries(counts).map(([label, count]) => miniStat(label, count)));

  if (!selectedManagerEmployee && names.length) selectedManagerEmployee = names[0];
  roster.replaceChildren(
    ...(names.length
      ? names.map((name) => employeeRosterButton(name))
      : [staffEmptyNote("No employee activity yet.")])
  );
  renderManagerEmployeeDetail(detail, selectedManagerEmployee);
}

function renderTimeoffList() {
  const timeoff = $("[data-timeoff-list]");
  if (!timeoff) return;
  const employee = dashboardStaffName();
  const visibleItems = employee
    ? state.timeoff.filter((item) => employeeMatches(item.employee, employee))
    : state.timeoff;
  timeoff.replaceChildren(
    ...(visibleItems.length
      ? visibleItems.slice(0, 10).map((item) => staffActivityRow({
          kind: "Time off",
          title: item.employee || "Employee",
          meta: `${item.start} to ${item.end}`,
          note: item.notes || "No notes",
          date: item.createdAt
        }))
      : [staffEmptyNote(employee ? "No time off requests for this name yet." : "No time off requests yet.")])
  );
}

function employeeNames() {
  const names = new Set();
  [...state.pricedItems, ...state.marketplace, ...state.photoItems, ...state.calendarEvents, ...state.timeoff].forEach((item) => {
    const name = String(item.employee || "").trim();
    if (name) names.add(name);
  });
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}

function employeeRosterButton(name) {
  const counts = employeeProductionCounts(name);
  const button = document.createElement("button");
  button.className = `employee-roster-button${employeeMatches(name, selectedManagerEmployee) ? " is-active" : ""}`;
  button.type = "button";
  button.append(strongEl(name), spanEl("", `${counts.total} saved action${counts.total === 1 ? "" : "s"}`));
  button.addEventListener("click", () => {
    selectedManagerEmployee = name;
    renderDashboard();
  });
  return button;
}

function renderManagerEmployeeDetail(detail, employee) {
  if (!employee) {
    detail.replaceChildren(headingEl("h3", "Pick an employee"), pEl("", "Click a name to see pricing, Marketplace, and calendar activity."));
    return;
  }
  const rows = employeeProductionRows(employee);
  const counts = employeeProductionCounts(employee);
  const header = divEl("manager-detail-head", [
    headingEl("h3", employee),
    pEl("", `${counts.priced} priced · ${counts.marketplace} Marketplace · ${counts.photos} photos · ${counts.timeoff} time off · ${counts.calendar} calendar`)
  ]);
  detail.replaceChildren(
    header,
    ...(rows.length ? rows.slice(0, 14).map(staffActivityRow) : [staffEmptyNote("No saved activity for this employee yet.")])
  );
}

function employeeProductionRows(employee) {
  const rows = [];
  state.pricedItems.forEach((item) => {
    if (!employeeMatches(item.employee, employee)) return;
    rows.push({
      kind: "Priced",
      title: item.name || "Priced item",
      meta: `${item.storePrice || "No shelf price"} shelf · ${item.marketPrice || "No Marketplace price"}`,
      note: item.status || categoryLabel(item.category),
      date: item.createdAt
    });
  });
  state.marketplace.forEach((item) => {
    if (!employeeMatches(item.employee, employee)) return;
    rows.push({
      kind: "Marketplace",
      title: item.title || item.itemName || "Marketplace listing",
      meta: `${item.price || "No price"} · ${statusLabel(item.status)}`,
      note: item.postedDate ? `Posted ${item.postedDate}` : "Not posted",
      date: item.createdAt
    });
  });
  state.photoItems.forEach((item) => {
    if (!employeeMatches(item.employee, employee)) return;
    rows.push({
      kind: "Photo",
      title: item.title || "Published photo",
      meta: `${labelForPhotoCategory(item.category)} · ${photoItemTypeLabel(item)}`,
      note: item.price || item.tag || item.note || "Public site photo",
      date: item.createdAt
    });
  });
  state.calendarEvents.forEach((item) => {
    if (!employeeMatches(item.employee, employee)) return;
    rows.push({
      kind: "Calendar",
      title: item.title || "Calendar item",
      meta: `${formatCalendarDate(item.date)} · ${formatTimeRange(item)}`,
      note: calendarStatusLabel(item.status),
      date: item.date
    });
  });
  state.timeoff.forEach((item) => {
    if (!employeeMatches(item.employee, employee)) return;
    rows.push({
      kind: "Time off",
      title: `${item.start} to ${item.end}`,
      meta: item.status || "Requested",
      note: item.notes || "No notes",
      date: item.createdAt
    });
  });
  return rows.sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
}

function employeeProductionCounts(employee) {
  const priced = state.pricedItems.filter((item) => employeeMatches(item.employee, employee)).length;
  const marketplace = state.marketplace.filter((item) => employeeMatches(item.employee, employee)).length;
  const photos = state.photoItems.filter((item) => employeeMatches(item.employee, employee)).length;
  const timeoff = state.timeoff.filter((item) => employeeMatches(item.employee, employee)).length;
  const calendar = state.calendarEvents.filter((item) => employeeMatches(item.employee, employee)).length;
  return { priced, marketplace, photos, timeoff, calendar, total: priced + marketplace + photos + timeoff + calendar };
}

function employeeNameForSave(value) {
  return (String(value || "").trim() || currentEmployeeName() || dashboardStaffName() || "Employee").trim();
}

function itemsVisibleToCurrentEmployee(items) {
  if (isManagerSignedIn()) return items;
  const employee = currentEmployeeName();
  return employee ? items.filter((item) => employeeMatches(item.employee, employee)) : items;
}

function employeeMatches(value, employee) {
  return normalizeEmployeeName(value) === normalizeEmployeeName(employee);
}

function normalizeEmployeeName(value) {
  return String(value || "").trim().toLowerCase();
}

function miniStat(label, value) {
  const card = articleEl("stat-card mini-stat-card");
  card.append(strongEl(String(value)), pEl("", label));
  return card;
}

function staffActivityRow(item) {
  const row = divEl("staff-activity-row");
  row.append(
    spanEl("staff-activity-kind", item.kind),
    divEl("staff-activity-copy", [
      headingEl("h4", item.title || "Staff activity"),
      pEl("", item.meta || ""),
      item.note ? pEl("", item.note) : ""
    ].filter(Boolean))
  );
  return row;
}

function staffEmptyNote(message) {
  const note = pEl("staff-empty-note", message);
  return note;
}

function bindContentTool() {
  $("[data-settings-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.settings = {
      ...state.settings,
      companyUrl: data.companyUrl.trim(),
      saleUrl: data.saleUrl.trim(),
      embedUrl: data.embedUrl.trim(),
      address: data.address.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      facebookUrl: data.facebookUrl.trim(),
      hours: data.hours.trim(),
      shortHours: data.hours.trim(),
      contactInfoVersion: CONTACT_INFO_VERSION,
      aiEndpoint: data.aiEndpoint.trim(),
      salesSyncUrl: data.salesSyncUrl.trim(),
      salesAutoSync: data.salesAutoSync === "on"
    };
    saveState();
    renderAll();
    maybeRefreshAuthorizedSales(true);
  });

  $("[data-pricing-settings-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.settings = {
      ...state.settings,
      thriftMarkdownPercent: clampPercent(data.thriftMarkdownPercent, 50),
      marketplacePercent: clampPercent(data.marketplacePercent, 90, 10, 150),
      clearanceMarkdownPercent: clampPercent(data.clearanceMarkdownPercent, 75),
      defaultPricingBasis: data.defaultPricingBasis === "retail" ? "retail" : "market"
    };
    saveState();
    renderAll();
  });

  $("[data-sync-sales-now]")?.addEventListener("click", () => {
    maybeRefreshAuthorizedSales(true);
  });

  $("[data-estate-workflow-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const workflow = estateSalesWorkflowFromForm(form);
    if (workflow.saleWizardUrl && !isEstateSalesUrl(workflow.saleWizardUrl)) {
      alert("Use a valid https://www.estatesales.net sale-wizard URL.");
      return;
    }
    if (workflow.liveSaleUrl && !isEstateSalesUrl(workflow.liveSaleUrl)) {
      alert("Use a valid https://www.estatesales.net live sale URL.");
      return;
    }
    if (!workflow.lightspeedCategoryCode) {
      alert("Add the Lightspeed category code, like MJO.");
      return;
    }
    if (workflow.saleStatus === "not-live" && !workflow.saleWizardUrl) {
      alert("Add the not-live sale-wizard pictures URL.");
      return;
    }
    if (workflow.saleStatus === "live" && !workflow.liveSaleUrl) {
      alert("Add the live public EstateSales.NET URL, or switch status back to Not live yet.");
      return;
    }
    state.settings = {
      ...state.settings,
      estateSalesWorkflow: {
        ...workflow,
        lastUpdated: new Date().toISOString()
      }
    };
    saveState();
    renderAll();
  });

  $("[data-copy-estate-workflow-command]")?.addEventListener("click", (event) => {
    const command = $("[data-estate-workflow-command]");
    copyField(command, event.currentTarget);
  });

  $("[data-reset-estate-workflow]")?.addEventListener("click", () => {
    state.settings = {
      ...state.settings,
      estateSalesWorkflow: normalizeEstateSalesWorkflow(
        window.VERNS_STARTER_DATA?.settings?.estateSalesWorkflow,
        window.VERNS_STARTER_DATA?.settings?.estateSalesWorkflow
      )
    };
    saveState();
    renderAll();
  });

  $("[data-estate-sale-form]")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!isEstateSalesUrl(data.url)) {
      alert("Use a valid https://www.estatesales.net sale URL.");
      return;
    }
    const id = estateSaleIdFromUrl(data.url) || createId("estate-sale");
    const previous = state.estateSales.find((item) => item.id === id);
    const uploadedImage = await firstFileToDataUrl(form.mainImage?.files || []);
    const sale = {
      id,
      title: data.title.trim(),
      url: data.url.trim(),
      city: data.city.trim(),
      address: data.address?.trim() || "",
      dateSummary: data.dateSummary.trim(),
      hours: data.hours.trim(),
      status: data.status,
      note: data.note.trim(),
      image: uploadedImage || data.imageUrl.trim() || previous?.image || "",
      lastReviewed: todayIsoDate(),
      createdAt: new Date().toISOString()
    };
    const existing = state.estateSales.findIndex((item) => item.id === sale.id);
    if (existing >= 0) {
      state.estateSales[existing] = { ...state.estateSales[existing], ...sale };
    } else {
      state.estateSales.unshift(sale);
    }
    if (["upcoming", "live"].includes(sale.status)) state.settings.saleUrl = sale.url;
    saveState();
    form.reset();
    renderAll();
  });

  const photoForm = $("[data-photo-item-form]");
  photoForm?.photo.addEventListener("change", () => updateAiPhotoPreview(photoForm));
  photoForm?.category.addEventListener("change", () => updateAiOverlayPreview(photoForm));
  photoForm?.price.addEventListener("input", () => updateAiOverlayPreview(photoForm));
  photoForm?.tag.addEventListener("input", () => updateAiOverlayPreview(photoForm));
  $("[data-ai-suggest-photo]")?.addEventListener("click", () => suggestPhotoItem(photoForm));

  photoForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const uploaded = await firstFileToDataUrl(form.photo.files);
    const image = uploaded || data.imageUrl.trim() || placeholderForPhotoCategory(data.category);
    state.photoItems.unshift({
      id: createId("photo"),
      category: data.category,
      itemType: data.itemType,
      title: data.title.trim(),
      price: data.price.trim(),
      tag: data.tag.trim(),
      note: data.note.trim(),
      employee: employeeNameForSave(data.employee),
      image,
      createdAt: new Date().toISOString()
    });
    saveState();
    form.reset();
    resetAiPhotoPreview();
    renderAll();
  });

  $("[data-special-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    state.specials.unshift({
      id: createId("special"),
      title: data.title.trim(),
      detail: data.detail.trim(),
      tag: data.tag.trim() || "Special"
    });
    saveState();
    form.reset();
    renderAll();
  });

  $("[data-reset-defaults]")?.addEventListener("click", () => {
    if (!confirm("Reset public content and employee data to starter content on this device?")) return;
    state = clone(window.VERNS_STARTER_DATA);
    saveState();
    renderAll();
  });
}

function renderContentLists() {
  renderEstateSaleAdmin();

  const photoList = $("[data-photo-item-list]");
  if (photoList) {
    photoList.replaceChildren(
      ...(state.photoItems.length
        ? state.photoItems.map((item) => {
            const activity = activityItem(item.title, [labelForPhotoCategory(item.category), item.price || "No price", item.note || ""]);
            if (item.image) activity.prepend(imageEl(item.image, item.title, "activity-thumb"));
            activity.append(miniActions(item.id, "photoItems"));
            return activity;
          })
        : [pEl("", "No website photos yet.")])
    );
  }

  const specialList = $("[data-special-list]");
  if (specialList) {
    specialList.replaceChildren(
      ...(state.specials.length
        ? state.specials.map((special) => {
            const activity = activityItem(special.title, [special.tag || "Special", special.detail]);
            activity.append(miniActions(special.id, "specials"));
            return activity;
          })
        : [pEl("", "No specials yet.")])
    );
  }
}

function renderPricingSettings() {
  const form = $("[data-pricing-settings-form]");
  if (!form) return;
  form.thriftMarkdownPercent.value = state.settings.thriftMarkdownPercent ?? 50;
  form.marketplacePercent.value = state.settings.marketplacePercent ?? 90;
  form.clearanceMarkdownPercent.value = state.settings.clearanceMarkdownPercent ?? 75;
  form.defaultPricingBasis.value = state.settings.defaultPricingBasis || "market";
}

function estateSalesWorkflowFromForm(form) {
  const data = Object.fromEntries(new FormData(form));
  const saleStatus = data.saleStatus === "live" ? "live" : "not-live";
  const saleWizardUrl = String(data.saleWizardUrl || "").trim();
  const liveSaleUrl = String(data.liveSaleUrl || "").trim();
  const estateSalesUrl = saleStatus === "live" && liveSaleUrl ? liveSaleUrl : saleWizardUrl || liveSaleUrl;
  const saleId = estateSalesNumericIdFromUrl(saleWizardUrl) || estateSalesNumericIdFromUrl(liveSaleUrl);
  const lightspeedCategoryCode = String(data.lightspeedCategoryCode || "").trim().toUpperCase();
  return normalizeEstateSalesWorkflow({
    saleTitle: saleId ? `Estate sale ${saleId}` : "Current estate sale",
    estateSalesUrl,
    saleWizardUrl,
    liveSaleUrl,
    saleStatus,
    saleId,
    lightspeedCategoryCode,
    lightspeedCategoryName: "",
    lightspeedCategoryId: "",
    minQoh: 1,
    requireImages: true,
    requirePrice: true,
    outputSlug: workflowOutputSlug(saleId, lightspeedCategoryCode)
  }, window.VERNS_STARTER_DATA?.settings?.estateSalesWorkflow);
}

function estateSalesWorkflowCommand(workflow) {
  const current = normalizeEstateSalesWorkflow(workflow, window.VERNS_STARTER_DATA?.settings?.estateSalesWorkflow);
  const parts = ["npm", "run", "lightspeed:stage", "--"];
  if (current.lightspeedCategoryCode) {
    parts.push("--category-code", shellQuote(current.lightspeedCategoryCode));
  }
  parts.push("--min-qoh", "1", "--require-price", "--require-images");
  parts.push("--limit", "100", "--clean", "--out", shellQuote(`output/lightspeed-estatesales/${current.outputSlug || workflowOutputSlug(current.saleId, current.lightspeedCategoryCode)}`));
  return parts.join(" ");
}

function estateSalesPicturesUrl(workflow) {
  const wizardUrl = String(workflow?.saleWizardUrl || "").trim();
  if (isSaleWizardPicturesUrl(wizardUrl)) return wizardUrl;
  const url = String(workflow?.estateSalesUrl || workflow?.liveSaleUrl || "").trim();
  if (isSaleWizardPicturesUrl(url)) return url;
  const saleId = String(
    workflow?.saleId
    || estateSalesNumericIdFromUrl(wizardUrl)
    || estateSalesNumericIdFromUrl(url)
    || ""
  ).replace(/\D/g, "");
  if (saleId) return `https://www.estatesales.net/account/sale-wizard/pictures/${saleId}`;
  return isEstateSalesUrl(url) ? url : "https://www.estatesales.net/account/sale-wizard";
}

function workflowCategoryLabel(workflow) {
  if (workflow.lightspeedCategoryId) return `Category ID ${workflow.lightspeedCategoryId}`;
  if (workflow.lightspeedCategoryCode) return `Code ${workflow.lightspeedCategoryCode}`;
  return workflow.lightspeedCategoryName || "Add category";
}

function renderEstateSaleAdmin() {
  const reviewBox = $("[data-sale-review-box]");
  const list = $("[data-estate-sale-list]");
  if (!reviewBox || !list) return;

  const due = (state.estateSales || []).filter((sale) => isSaleReviewDue(sale) && sale.status !== "past");
  reviewBox.replaceChildren(
    spanEl("tag", due.length ? `${due.length} to review` : "Checked"),
    pEl("", due.length
      ? "Open each official sale page today, confirm dates/times/status, then tap Reviewed today."
      : "No sale cards need daily review right now.")
  );

  if (!state.estateSales?.length) {
    list.replaceChildren(pEl("", "No EstateSales.NET sale links saved yet."));
    return;
  }

  list.replaceChildren(
    ...state.estateSales.map((sale) => {
      const activity = activityItem(sale.title, [
        `${saleStatusLabel(sale.status)} · ${sale.city || "City not set"} · ${sale.dateSummary || "Dates not set"}`,
        sale.hours || "Hours not set",
        `${reviewStamp(sale.lastReviewed)} · ${sale.image ? "Photo attached" : "No main photo"} · ${displayUrl(sale.url)}`
      ]);
      if (sale.image) activity.prepend(imageEl(sale.image, sale.title, "activity-thumb"));
      activity.append(saleActions(sale.id, sale.url));
      return activity;
    })
  );
}

function saleActions(id, url) {
  const wrap = divEl("mini-actions");
  const open = linkEl("tiny-btn", url, "Open official page");
  const reviewed = document.createElement("button");
  reviewed.className = "tiny-btn";
  reviewed.type = "button";
  reviewed.textContent = "Reviewed today";
  reviewed.addEventListener("click", () => {
    const sale = state.estateSales.find((item) => item.id === id);
    if (!sale) return;
    sale.lastReviewed = todayIsoDate();
    saveState();
    renderAll();
  });
  const remove = document.createElement("button");
  remove.className = "tiny-btn";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.addEventListener("click", () => {
    if (!confirm("Remove this sale link from this device?")) return;
    state.estateSales = state.estateSales.filter((item) => item.id !== id);
    saveState();
    renderAll();
  });
  wrap.append(open, reviewed, remove);
  return wrap;
}

async function updateAiPhotoPreview(form) {
  const [file] = Array.from(form.photo.files || []);
  if (!file) {
    resetAiPhotoPreview();
    return;
  }
  const image = await fileToDataUrl(file);
  const preview = $("[data-ai-preview-image]");
  const wrap = preview?.closest("[data-ai-photo-preview]");
  if (wrap) wrap.classList.remove("is-empty");
  preview.hidden = false;
  preview.src = image;
  preview.alt = file.name || "Selected item preview";
  updateAiOverlayPreview(form);
}

function resetAiPhotoPreview() {
  const preview = $("[data-ai-preview-image]");
  const overlay = $("[data-ai-preview-overlay]");
  const status = $("[data-ai-status]");
  if (preview) {
    preview.removeAttribute("src");
    preview.alt = "Selected item preview";
    preview.hidden = true;
    const wrap = preview.closest("[data-ai-photo-preview]");
    if (wrap) wrap.classList.add("is-empty");
  }
  if (overlay) overlay.hidden = true;
  if (status) status.textContent = "Upload a photo, then ask for a quick suggestion.";
}

function updateAiOverlayPreview(form) {
  const overlay = $("[data-ai-preview-overlay]");
  if (!overlay || !form) return;
  const category = form.category.value;
  const price = form.price.value.trim();
  const tag = form.tag.value.trim();
  const shouldShow = category === "clearance" && Boolean(price || tag);
  overlay.hidden = !shouldShow;
  $("[data-ai-preview-price]").textContent = price || "Sale";
  $("[data-ai-preview-label]").textContent = tag || "Last Chance";
}

async function suggestPhotoItem(form) {
  if (!form) return;
  const status = $("[data-ai-status]");
  status.textContent = "Thinking through category, name, and price...";

  const [file] = Array.from(form.photo.files || []);
  const image = file ? await firstFileToDataUrl([file]) : "";
  const hint = form.aiHint.value.trim();
  const suggestion = await requestPhotoSuggestion({
    image,
    hint,
    filename: file?.name || "",
    currentCategory: form.category.value
  });

  form.category.value = suggestion.category;
  if (form.itemType) form.itemType.value = suggestion.itemType;
  form.title.value = suggestion.title;
  form.price.value = suggestion.price;
  form.tag.value = suggestion.tag;
  form.note.value = suggestion.note;
  updateAiOverlayPreview(form);
  status.textContent = suggestion.source === "endpoint"
    ? "AI suggestion added. Staff should still verify condition and price."
    : "Smart local suggestion added. Add a short hint for better results.";
}

async function requestPhotoSuggestion(payload) {
  const endpoint = state.settings.aiEndpoint;
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const data = await response.json();
        return normalizeSuggestion(data, "endpoint");
      }
    } catch {
      // Fall through to the local helper if the endpoint is not reachable.
    }
  }
  return localPhotoSuggestion(payload);
}

async function maybeRefreshAuthorizedSales(force = false) {
  const endpoint = String(state.settings.salesSyncUrl || "").trim();
  if (!endpoint || !isAllowedSalesSyncUrl(endpoint)) return;
  if (!force && state.settings.salesAutoSync === false) return;
  if (!force && isMissingStaticSalesSyncEndpoint(endpoint)) return;

  const lastSync = Date.parse(state.settings.lastSalesSyncAt || "");
  const recentlySynced = !Number.isNaN(lastSync) && Date.now() - lastSync < 24 * 60 * 60 * 1000;
  if (!force && recentlySynced) return;

  lastSalesSyncStatus = "Checking EstateSales.NET sale links...";
  renderSettings();

  try {
    const response = await fetch(endpoint, { headers: { Accept: "application/json" } });
    if (!response.ok) {
      lastSalesSyncStatus = "Sale sync did not complete. Keeping the last saved sale board.";
      renderSettings();
      return;
    }
    const payload = await response.json();
    const sales = normalizeSaleFeed(payload);
    if (!sales.length) {
      lastSalesSyncStatus = payload?.message || "No active sales came back from the sync endpoint.";
      renderSettings();
      return;
    }

    const existingImages = new Map((state.estateSales || []).map((sale) => [sale.id, sale.image || ""]));
    state.estateSales = sales.map((sale) => ({
      ...sale,
      image: sale.image || existingImages.get(sale.id) || ""
    }));
    state.settings.lastSalesSyncAt = new Date().toISOString();
    if (!getLiveEstateSaleUrl(state.settings.saleUrl)) {
      state.settings.saleUrl = getPrimaryEstateSaleUrl() || state.settings.saleUrl;
    }
    lastSalesSyncStatus = payload?.message || `Updated ${sales.length} sale link${sales.length === 1 ? "" : "s"} from the sync endpoint.`;
    saveState();
    renderAll();
    settleHashScroll();
  } catch {
    lastSalesSyncStatus = "Sale sync could not reach the backend. Keeping the last saved sale board.";
    renderSettings();
    // Keep the last good employee-managed sale board if the authorized feed is down.
  }
}

function isMissingStaticSalesSyncEndpoint(endpoint) {
  const host = window.location.hostname.toLowerCase();
  const staticHost = host === "estatesbyvern.com" || host === "www.estatesbyvern.com" || host.endsWith(".github.io");
  return staticHost && String(endpoint).startsWith("/api/");
}

function isAllowedSalesSyncUrl(value) {
  if (String(value).startsWith("/api/")) return true;
  try {
    const url = new URL(value);
    const localHost = ["localhost", "127.0.0.1", "::1"].includes(url.hostname);
    return url.protocol === "https:" || (url.protocol === "http:" && localHost);
  } catch {
    return false;
  }
}

function normalizeSaleFeed(payload) {
  const rawSales = Array.isArray(payload) ? payload : payload?.sales;
  if (!Array.isArray(rawSales)) return [];
  return rawSales
    .map((sale) => ({
      id: String(sale.id || estateSaleIdFromUrl(sale.url) || createId("estate-sale")),
      title: String(sale.title || "Estate sale").slice(0, 90),
      url: String(sale.url || ""),
      city: String(sale.city || sale.location || "").slice(0, 80),
      address: String(sale.address || "").slice(0, 120),
      dateSummary: String(sale.dateSummary || sale.dates || "").slice(0, 80),
      hours: String(sale.hours || "").slice(0, 100),
      status: ["upcoming", "live", "ended", "past", "canceled"].includes(sale.status) ? sale.status : "upcoming",
      note: String(sale.note || sale.description || "Full details and photos open on EstateSales.NET.").slice(0, 180),
      image: String(sale.image || sale.mainImage || "").slice(0, 400000),
      lastReviewed: String(sale.lastReviewed || todayIsoDate()).slice(0, 10),
      createdAt: String(sale.createdAt || new Date().toISOString())
    }))
    .filter((sale) => isEstateSalesUrl(sale.url));
}

function localPhotoSuggestion({ hint, filename, currentCategory }) {
  const text = `${hint} ${filename}`.toLowerCase();
  const rules = [
    { match: ["clearance", "yellow", "last", "markdown"], category: "clearance", itemType: "scratch-dent", title: "Last chance warehouse item", price: "$10", tag: "Last chance", note: "Final markdown. Verify item is still on the clearance row." },
    { match: ["dresser", "table", "chair", "cabinet", "desk", "sofa", "couch"], category: "featured", itemType: "furniture", title: "Vintage furniture piece", price: "$45-$125", tag: "Fresh find", note: "Check wood, drawers, legs, and measurements before posting." },
    { match: ["lamp", "light", "brass"], category: "featured", itemType: "lamps", title: "Vintage lamp", price: "$18-$45", tag: "Fresh find", note: "Confirm it powers on and note shade condition." },
    { match: ["tool", "drill", "saw", "wrench", "garage"], category: "special", itemType: "tools", title: "Garage tool find", price: "$8-$35", tag: "Warehouse special", note: "Group small tools when it makes the price clearer." },
    { match: ["dish", "glass", "china", "bowl", "kitchen"], category: "gallery", itemType: "housewares", title: "Kitchen and housewares lot", price: "$5-$25", tag: "Floor photo", note: "Mention set count, chips, and any maker marks." }
  ];
  const found = rules.find((rule) => rule.match.some((word) => text.includes(word)));
  if (found) return normalizeSuggestion(found, "local");

  return normalizeSuggestion({
    category: currentCategory || "featured",
    itemType: "homegoods",
    title: "Estate sale warehouse find",
    price: currentCategory === "clearance" ? "$10-$25" : "$15-$45",
    tag: currentCategory === "clearance" ? "Last chance" : "Fresh find",
    note: "Staff should confirm item name, condition, measurements, and price."
  }, "local");
}

function normalizeSuggestion(data, source) {
  const category = ["featured", "clearance", "special", "gallery"].includes(data.category) ? data.category : "featured";
  const itemType = isPhotoItemType(data.itemType) ? data.itemType : photoItemType(data);
  return {
    source,
    category,
    itemType: itemType === "all" ? "homegoods" : itemType,
    title: String(data.title || data.name || "Estate sale warehouse find").slice(0, 80),
    price: String(data.price || data.suggestedPrice || "$15-$45").slice(0, 30),
    tag: String(data.tag || (category === "clearance" ? "Last chance" : "Fresh find")).slice(0, 30),
    note: String(data.note || data.description || "Staff should verify condition and price before publishing.").slice(0, 180)
  };
}

function bindImportExport() {
  $("[data-export-data]")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `verns-website-data-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  });

  $("[data-import-data]")?.addEventListener("change", async (event) => {
    const [file] = event.currentTarget.files || [];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      state = normalizeState({ ...window.VERNS_STARTER_DATA, ...imported });
      saveState();
      renderAll();
      event.currentTarget.value = "";
    } catch {
      alert("That file could not be imported. Use a JSON export from this site.");
    }
  });
}

function miniActions(id, collection) {
  const wrap = divEl("mini-actions");
  const remove = document.createElement("button");
  remove.className = "tiny-btn";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.addEventListener("click", () => {
    if (!confirm("Remove this saved item from this device?")) return;
    state[collection] = state[collection].filter((item) => item.id !== id);
    saveState();
    renderAll();
  });
  wrap.append(remove);
  return wrap;
}

function filesToDataUrls(files, limit = 1) {
  return Promise.all(Array.from(files || []).slice(0, limit).map((file) => fileToDataUrl(file)));
}

function firstFileToDataUrl(files) {
  const [file] = Array.from(files || []);
  return file ? fileToDataUrl(file) : Promise.resolve("");
}

async function fileToUploadImage(file) {
  try {
    const dataUrl = await fileToDataUrl(file);
    const blob = dataUrlToBlob(dataUrl);
    if (blob?.size) return { blob, filename: "pricing-photo.jpg" };
  } catch {
    // Keep the original file as a last resort if the browser cannot render it.
  }
  return { blob: file, filename: file.name || "pricing-photo.jpg" };
}

function dataUrlToBlob(dataUrl) {
  const match = String(dataUrl || "").match(/^data:([^;,]+)(?:;[^,]*)?;base64,(.+)$/);
  if (!match) return null;
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: match[1] || "image/jpeg" });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.type.startsWith("image/")) {
      const img = new Image();
      img.onload = () => {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(img.src);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function copyField(field, button) {
  const value = field?.value || field?.textContent || "";
  if (!value) {
    flashCopyButton(button, "Nothing to copy");
    return;
  }

  const fallbackCopy = () => {
    field.focus?.();
    field.select?.();
    const copied = document.execCommand?.("copy");
    flashCopyButton(button, copied ? "Copied" : "Select + copy");
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(value).then(
      () => flashCopyButton(button, "Copied"),
      fallbackCopy
    );
    return;
  }

  fallbackCopy();
}

function flashCopyButton(button, label) {
  if (!button) return;
  button.dataset.defaultLabel = button.dataset.defaultLabel || button.textContent;
  button.textContent = label;
  window.setTimeout(() => {
    button.textContent = button.dataset.defaultLabel;
  }, 1300);
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function wholeNumber(value, fallback, min = 0) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.round(number));
}

function clampPercent(value, fallback, min = 0, max = 95) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, number));
}

function workflowOutputSlug(...values) {
  const source = values.filter(Boolean).join(" ").trim() || "current-estate-sale";
  return source
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "current-estate-sale";
}

function shellQuote(value) {
  const text = String(value || "");
  if (/^[A-Za-z0-9_./:@=-]+$/.test(text)) return text;
  return `"${text.replace(/(["\\$`])/g, "\\$1")}"`;
}

function roundPrice(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return 0;
  if (number < 20) return Math.max(1, Math.round(number));
  if (number < 100) return Math.round(number / 5) * 5;
  return Math.round(number / 10) * 10;
}

function moneyValue(value) {
  const number = Number(String(value || "").replace(/[^0-9.]/g, ""));
  return number > 0 ? `$${roundPrice(number)}` : "";
}

function numericMoney(value) {
  return Number(String(value || "").replace(/[^0-9.]/g, "")) || 0;
}

function normalizedConditionValue(value) {
  const clean = String(value || "").toLowerCase();
  if (clean.includes("new")) return "new";
  if (clean.includes("excellent")) return "excellent";
  if (clean.includes("fair")) return "fair";
  if (clean.includes("repair") || clean.includes("poor")) return "repair";
  return "good";
}

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function displayDate(value) {
  const parsed = Date.parse(`${value}T00:00:00`);
  if (Number.isNaN(parsed)) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(parsed));
}

function estateSaleIdFromUrl(value) {
  const numeric = estateSalesNumericIdFromUrl(value);
  return numeric ? `estate-sale-${numeric}` : "";
}

function estateSalesNumericIdFromUrl(value) {
  try {
    const url = new URL(value);
    const parts = url.pathname.split("/").filter(Boolean);
    const numeric = parts.findLast((part) => /^\d{5,}$/.test(part));
    return numeric || "";
  } catch {
    return "";
  }
}

function categoryLabel(category) {
  return window.VERNS_PRICE_GUIDE[category]?.label || category;
}

function conditionLabel(condition) {
  return {
    new: "New",
    excellent: "Excellent",
    good: "Good",
    fair: "Fair",
    repair: "Needs repair"
  }[condition] || condition;
}

function statusLabel(status) {
  return {
    pending: "Pending",
    posted: "Posted manually",
    sold: "Sold",
    closed: "Closed out",
    unsold: "Unsold"
  }[status] || status;
}

function labelForPhotoCategory(category) {
  return {
    featured: "Featured",
    clearance: "Last chance",
    special: "Warehouse special",
    gallery: "Floor photo"
  }[category] || "Photo";
}

function placeholderForPhotoCategory(category) {
  return {
    featured: "assets/img/placeholder-furniture.svg",
    clearance: "assets/img/placeholder-clearance.svg",
    special: "assets/img/placeholder-tools.svg",
    gallery: "assets/img/placeholder-furniture.svg"
  }[category] || "assets/img/placeholder-furniture.svg";
}

function articleEl(className) {
  const el = document.createElement("article");
  el.className = className;
  return el;
}

function divEl(className, children = []) {
  const el = document.createElement("div");
  if (className) el.className = className;
  children.forEach((child) => child && el.append(child));
  return el;
}

function spanEl(className, text) {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = text || "";
  return el;
}

function pEl(className, text) {
  const el = document.createElement("p");
  if (className) el.className = className;
  el.textContent = text || "";
  return el;
}

function linkEl(className, href, text) {
  const el = document.createElement("a");
  if (className) el.className = className;
  el.href = href;
  el.target = "_blank";
  el.rel = "noopener";
  el.textContent = text || href;
  return el;
}

function headingEl(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text || "";
  return el;
}

function strongEl(text) {
  const el = document.createElement("strong");
  el.textContent = text;
  return el;
}

function imageEl(src, alt, className = "") {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt || "";
  img.loading = "lazy";
  if (className) img.className = className;
  return img;
}

function optionEl(value, text) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = text;
  return option;
}

function cell(text) {
  const td = document.createElement("td");
  td.textContent = text || "";
  return td;
}

function activityItem(title, lines = []) {
  const item = divEl("activity-item");
  const header = document.createElement("header");
  header.append(headingEl("h4", title));
  item.append(header);
  lines.filter(Boolean).forEach((line) => item.append(pEl("", line)));
  return item;
}
