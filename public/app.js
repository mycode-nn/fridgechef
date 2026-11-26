import { CATEGORY_LABELS, INGREDIENTS, INGREDIENT_MAP } from './data/ingredients.js';
import { CUISINES, RECIPES, TEMP_TYPES } from './data/recipes.js';
import {
  ACTIVITY_I18N,
  CATEGORY_I18N,
  CUISINE_I18N,
  DIFFICULTY_I18N,
  GOAL_I18N,
  INGREDIENT_I18N,
  MEAL_I18N,
  RECIPE_I18N,
  TEMP_I18N,
} from './data/translations.js';
import { getStoredLang, saveLang, SUPPORTED_LANGS, t } from './i18n.js';
import {
  calculateMealTargets,
  compareRecipeToTarget,
  getStorageStatus,
  matchRecipes,
  synthesizeClientRecipe,
} from './utils/nutrition.js';

const STORAGE_KEY = 'fridgechef_store_v1';
const AI_CONFIG_KEY = 'fridgechef_ai_config_v1';

const DEFAULT_PROFILE = {
  gender: 'male',
  age: 28,
  heightCm: 175,
  weightKg: 68,
  activity: 'light',
  goal: 'maintain',
  mealType: '午餐',
};

function todayIsoDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createSampleFridge() {
  return [
    { id: 'chicken_breast', storage: 'fridge', addedAt: todayIsoDate(-1) },
    { id: 'egg', storage: 'fridge', addedAt: todayIsoDate(-3) },
    { id: 'tomato', storage: 'fridge', addedAt: todayIsoDate(-2) },
    { id: 'cucumber', storage: 'fridge', addedAt: todayIsoDate(-4) },
    { id: 'broccoli', storage: 'fridge', addedAt: todayIsoDate(0) },
    { id: 'salmon', storage: 'freezer', addedAt: todayIsoDate(-5) },
    { id: 'asparagus', storage: 'fridge', addedAt: todayIsoDate(-1) },
    { id: 'butter', storage: 'fridge', addedAt: todayIsoDate(-6) },
    { id: 'lemon', storage: 'fridge', addedAt: todayIsoDate(-2) },
    { id: 'lettuce', storage: 'fridge', addedAt: todayIsoDate(-3) },
    { id: 'toast_bread', storage: 'freezer', addedAt: todayIsoDate(-4) },
    { id: 'rice', storage: 'freezer', addedAt: todayIsoDate(-2) },
  ];
}

function createInitialStore() {
  return {
    activeUsername: 'guest',
    accounts: {
      guest: {
        username: 'guest',
        displayName: 'Guest Demo',
        isGuest: true,
        pin: '',
        profile: { ...DEFAULT_PROFILE },
        fridge: createSampleFridge(),
        assumeBasicSeasonings: true,
        customRecipes: [],
      },
    },
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStore();
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.accounts || !parsed.activeUsername) return createInitialStore();
    if (!parsed.accounts[parsed.activeUsername]) {
      parsed.activeUsername = Object.keys(parsed.accounts)[0] || 'guest';
    }
    return parsed;
  } catch {
    return createInitialStore();
  }
}

function loadAiConfig() {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (!raw) {
      return { enabled: false, baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', apiKey: '' };
    }
    return JSON.parse(raw);
  } catch {
    return { enabled: false, baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', apiKey: '' };
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const state = {
  lang: getStoredLang(),
  store: loadStore(),
  aiConfig: loadAiConfig(),
  activeTab: 'today',
  lastAiRecipe: null,
  lastAiMeta: null,
};

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store));
}

function saveAiConfig() {
  localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(state.aiConfig));
}

function getCurrentAccount() {
  return state.store.accounts[state.store.activeUsername];
}

function getAllRecipes() {
  const account = getCurrentAccount();
  return [...(account.customRecipes || []), ...RECIPES];
}

// ============ Localization Helpers ============
function tr(key, vars = {}) {
  return t(state.lang, key, vars);
}

function locMap(mapObj, key, fallback = '') {
  const entry = mapObj[key];
  if (!entry) return fallback || key;
  return entry[state.lang] || entry.en || fallback || key;
}

function getLocIngredient(item) {
  if (!item) return { name: '', aliases: [], fridgeLabel: '', freezerLabel: '', storageTip: '', categoryLabel: '' };
  const lang = state.lang;
  const catLabel = locMap(CATEGORY_I18N, item.category, CATEGORY_LABELS[item.category]);
  if (lang === 'zh') {
    return {
      name: item.name,
      aliases: item.aliases || [],
      fridgeLabel: item.fridgeLabel,
      freezerLabel: item.freezerLabel,
      storageTip: item.storageTip,
      categoryLabel: catLabel,
    };
  }
  const trans = INGREDIENT_I18N[item.id]?.[lang] || INGREDIENT_I18N[item.id]?.en;
  if (!trans) {
    return {
      name: item.name,
      aliases: item.aliases || [],
      fridgeLabel: item.fridgeLabel,
      freezerLabel: item.freezerLabel,
      storageTip: item.storageTip,
      categoryLabel: catLabel,
    };
  }
  return {
    name: trans.name,
    aliases: [...(trans.aliases || []), item.name, ...(item.aliases || [])],
    fridgeLabel: trans.fridge,
    freezerLabel: trans.freezer,
    storageTip: trans.tip,
    categoryLabel: catLabel,
  };
}

function getLocRecipe(recipe) {
  const lang = state.lang;
  const cuisineLabel = locMap(CUISINE_I18N, recipe.cuisine, recipe.cuisine);
  const tempLabel = locMap(TEMP_I18N, recipe.tempType, recipe.tempType);
  const difficultyLabel = locMap(DIFFICULTY_I18N, recipe.difficulty || '简单', recipe.difficulty || '简单');

  if (recipe.i18n && recipe.i18n[lang]) {
    const locBlock = recipe.i18n[lang];
    return {
      title: locBlock.title || recipe.title,
      description: locBlock.desc || recipe.description || '',
      steps: locBlock.steps || recipe.steps || [],
      portionAdvice: locBlock.advice || recipe.portionAdvice || '',
      cuisineLabel,
      tempLabel,
      difficultyLabel,
    };
  }

  // Handle legacy saved local AI recipes that were stored in Chinese before i18n block existed
  if (recipe.id?.startsWith('ai-local-') && lang !== 'zh' && /[\u4e00-\u9fa5]/.test(recipe.title || '')) {
    const mappedIngs = (recipe.ingredients || [])
      .filter((ing) => ing.id && INGREDIENT_MAP[ing.id] && INGREDIENT_MAP[ing.id].category !== 'seasoning')
      .map((ing) => {
        const meta = INGREDIENT_MAP[ing.id];
        return {
          id: meta.id,
          name: getLocIngredient(meta).name,
          category: meta.category,
          names: {
            en: INGREDIENT_I18N[meta.id]?.en?.name || meta.name,
            zh: meta.name,
            fr: INGREDIENT_I18N[meta.id]?.fr?.name || meta.name,
          },
        };
      });
    const rebuilt = synthesizeClientRecipe({
      lang,
      ingredients: mappedIngs,
      cuisinePreference: recipe.cuisine,
      tempPreference: recipe.tempType,
      nutritionTarget: recipe.nutritionPerServing,
    });
    return {
      title: rebuilt.title,
      description: rebuilt.description,
      steps: rebuilt.steps,
      portionAdvice: rebuilt.portionAdvice,
      cuisineLabel,
      tempLabel,
      difficultyLabel,
    };
  }

  if (lang === 'zh' || recipe.id?.startsWith('ai-')) {
    return {
      title: recipe.title,
      description: recipe.description || '',
      steps: recipe.steps || [],
      portionAdvice: recipe.portionAdvice || '',
      cuisineLabel,
      tempLabel,
      difficultyLabel,
    };
  }
  const trans = RECIPE_I18N[recipe.id]?.[lang] || RECIPE_I18N[recipe.id]?.en;
  if (!trans) {
    return {
      title: recipe.title,
      description: recipe.description || '',
      steps: recipe.steps || [],
      portionAdvice: recipe.portionAdvice || '',
      cuisineLabel,
      tempLabel,
      difficultyLabel,
    };
  }
  return {
    title: trans.title,
    description: trans.desc,
    steps: trans.steps,
    portionAdvice: trans.advice,
    cuisineLabel,
    tempLabel,
    difficultyLabel,
  };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

// ============ Static DOM Translation Sync ============
function applyStaticTranslations() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : state.lang;
  document.title = tr('pageTitle');

  document.getElementById('brandTitleText').textContent = tr('brandTitle');
  document.getElementById('brandSubText').textContent = tr('brandSub');
  document.getElementById('brandTaglineText').textContent = tr('brandTagline');
  document.getElementById('headerMealSummary').title = tr('mealSummaryTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = tr(el.dataset.i18n);
  });

  // Sync language button states (header + settings)
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  // Guest banner
  const banner = document.getElementById('guestBanner');
  banner.querySelector('strong').textContent = tr('guestBannerTitle');
  banner.querySelector('span').textContent = tr('guestBannerDesc');
  document.getElementById('openLoginFromBanner').textContent = tr('guestBannerBtn');

  // AI hero card
  const aiHero = document.querySelector('.ai-hero-card');
  aiHero.querySelector('.pill-accent').textContent = tr('aiHeroBadge');
  aiHero.querySelector('h2').textContent = tr('aiHeroTitle');
  aiHero.querySelector('p').textContent = tr('aiHeroDesc');
  document.getElementById('aiExtraInput').placeholder = tr('aiExtraPlaceholder');
  document.getElementById('aiGenerateBtn').textContent = tr('aiGenerateBtn');

  // AI select dropdowns (preserve selection)
  const aiC = document.getElementById('aiCuisineSelect');
  const prevAiC = aiC.value || '不限';
  aiC.innerHTML = [
    `<option value="不限">${escapeHtml(tr('aiCuisineAny'))}</option>`,
    ...CUISINES.filter((c) => c !== '全部').map(
      (c) => `<option value="${c}">${escapeHtml(locMap(CUISINE_I18N, c))}</option>`
    ),
  ].join('');
  aiC.value = prevAiC;

  const aiT = document.getElementById('aiTempSelect');
  const prevAiT = aiT.value || '不限';
  aiT.innerHTML = [
    `<option value="不限">${escapeHtml(tr('aiTempAny'))}</option>`,
    ...TEMP_TYPES.filter((x) => x !== '全部').map(
      (x) => `<option value="${x}">${escapeHtml(locMap(TEMP_I18N, x))}</option>`
    ),
  ].join('');
  aiT.value = prevAiT;

  // Today section header & filter
  const todaySec = document.querySelector('#tab-today .section-header-row');
  todaySec.querySelector('h3').textContent = tr('todaySectionTitle');
  todaySec.querySelector('p').textContent = tr('todaySectionDesc');
  document.getElementById('todayOnlyReadyToggle').nextSibling.textContent = ` ${tr('onlyReadyLabel')}`;

  // Filter selects (Today & Global)
  const prefixCuisine = state.lang === 'zh' ? '菜系：' : state.lang === 'fr' ? 'Cuisine : ' : 'Cuisine: ';
  const prefixTemp = state.lang === 'zh' ? '冷热：' : state.lang === 'fr' ? 'Temp. : ' : 'Type: ';
  const cuisineOpts = CUISINES.map((c) => `<option value="${c}">${escapeHtml(prefixCuisine + locMap(CUISINE_I18N, c))}</option>`).join('');
  const tempOpts = TEMP_TYPES.map((x) => `<option value="${x}">${escapeHtml(prefixTemp + locMap(TEMP_I18N, x))}</option>`).join('');

  ['todayCuisineFilter', 'globalCuisineFilter'].forEach((id) => {
    const el = document.getElementById(id);
    const prev = el.value || '全部';
    el.innerHTML = cuisineOpts;
    el.value = prev;
  });
  ['todayTempFilter', 'globalTempFilter'].forEach((id) => {
    const el = document.getElementById(id);
    const prev = el.value || '全部';
    el.innerHTML = tempOpts;
    el.value = prev;
  });

  // Fridge tab static labels
  const fridgeLeft = document.querySelector('#tab-fridge .card:first-child');
  fridgeLeft.querySelector('h3').textContent = tr('fridgeAddTitle');
  fridgeLeft.querySelector('p').textContent = tr('fridgeAddDesc');
  const fridgeLabels = fridgeLeft.querySelectorAll('.form-row label');
  fridgeLabels[0].textContent = tr('searchIngLabel');
  fridgeLabels[1].textContent = tr('storageTypeLabel');
  fridgeLabels[2].textContent = tr('storageDateLabel');
  document.getElementById('ingredientSearchInput').placeholder = tr('searchIngPlaceholder');
  const storageSel = document.getElementById('addStorageType');
  storageSel.options[0].text = tr('storageFridgeOpt');
  storageSel.options[1].text = tr('storageFreezerOpt');
  document.querySelector('#assumeSeasoningsToggle + span').textContent = tr('assumeSeasoningsLabel');

  const fridgeRight = document.querySelector('#tab-fridge .card:last-child');
  fridgeRight.querySelector('h3').textContent = tr('myFridgeTitle');
  document.getElementById('loadSampleFridgeBtn').textContent = tr('loadSampleBtn');
  document.getElementById('clearFridgeBtn').textContent = tr('clearFridgeBtn');

  // Global Recipes tab static labels
  const globalHeader = document.querySelector('#tab-recipes .section-header-row');
  globalHeader.querySelector('h3').textContent = tr('globalRecipesTitle');
  globalHeader.querySelector('p').textContent = tr('globalRecipesDesc');
  document.getElementById('globalRecipeSearch').placeholder = tr('searchRecipePlaceholder');

  // Storage Guide tab static labels
  const storageHeader = document.querySelector('#tab-storage .section-header-row');
  storageHeader.querySelector('h3').textContent = tr('storageGuideTitle');
  storageHeader.querySelector('p').textContent = tr('storageGuideDesc');
  document.getElementById('storageSearchInput').placeholder = tr('searchStoragePlaceholder');
  const catSel = document.getElementById('storageCategoryFilter');
  const prevCat = catSel.value || 'all';
  catSel.innerHTML = [
    `<option value="all">${escapeHtml(tr('allCategoriesOpt'))}</option>`,
    ...Object.keys(CATEGORY_I18N).map(
      (k) => `<option value="${k}">${escapeHtml(locMap(CATEGORY_I18N, k))}</option>`
    ),
  ].join('');
  catSel.value = prevCat;

  // Settings tab static labels
  const profCard = document.querySelector('#tab-settings .card:first-child');
  profCard.querySelector('h3').textContent = tr('settingsProfileTitle');
  profCard.querySelector('p').textContent = tr('settingsProfileDesc');
  profCard.querySelector('label[for="profGender"]').textContent = tr('labelGender');
  profCard.querySelector('label[for="profAge"]').textContent = tr('labelAge');
  profCard.querySelector('label[for="profHeight"]').textContent = tr('labelHeight');
  profCard.querySelector('label[for="profWeight"]').textContent = tr('labelWeight');
  profCard.querySelector('label[for="profActivity"]').textContent = tr('labelActivity');
  profCard.querySelector('label[for="profGoal"]').textContent = tr('labelGoal');

  const gSel = document.getElementById('profGender');
  gSel.options[0].text = tr('optMale');
  gSel.options[1].text = tr('optFemale');

  const actSel = document.getElementById('profActivity');
  const prevAct = actSel.value || 'light';
  actSel.innerHTML = Object.keys(ACTIVITY_I18N)
    .map((k) => `<option value="${k}">${escapeHtml(locMap(ACTIVITY_I18N, k))}</option>`)
    .join('');
  actSel.value = prevAct;

  const goalSel = document.getElementById('profGoal');
  const prevGoal = goalSel.value || 'maintain';
  goalSel.innerHTML = Object.keys(GOAL_I18N)
    .map((k) => `<option value="${k}">${escapeHtml(locMap(GOAL_I18N, k))}</option>`)
    .join('');
  goalSel.value = prevGoal;

  const mealLabelEl = document.querySelector('#mealTypeSelector').previousElementSibling;
  if (mealLabelEl) mealLabelEl.textContent = tr('labelMealSelector');
  const mealBtns = document.querySelectorAll('#mealTypeSelector button');
  mealBtns[0].textContent = tr('mealBtnBreakfast');
  mealBtns[1].textContent = tr('mealBtnLunch');
  mealBtns[2].textContent = tr('mealBtnDinner');

  // AI & Backup cards
  const stackCards = document.querySelectorAll('#tab-settings .stack-col .card');
  const aiCard = stackCards[1];
  aiCard.querySelector('h3').textContent = tr('aiConfigTitle');
  aiCard.querySelector('p').textContent = tr('aiConfigDesc');
  document.querySelector('#aiEnabledToggle + span').textContent = tr('aiEnableLabel');
  const aiPresetLabel = aiCard.querySelector('.preset-row').previousElementSibling;
  if (aiPresetLabel) aiPresetLabel.textContent = tr('aiPresetsLabel');
  aiCard.querySelector('label[for="aiBaseUrl"]').textContent = tr('aiBaseUrlLabel');
  aiCard.querySelector('label[for="aiModelName"]').textContent = tr('aiModelLabel');
  aiCard.querySelector('label[for="aiApiKey"]').textContent = tr('aiKeyLabel');
  document.getElementById('aiApiKey').placeholder = tr('aiKeyPlaceholder');
  document.getElementById('saveAiConfigBtn').textContent = tr('saveAiBtn');
  document.getElementById('testAiConfigBtn').textContent = tr('testAiBtn');
  const ollamaBtn = document.getElementById('ollamaPresetBtn');
  if (ollamaBtn) ollamaBtn.textContent = tr('ollamaPresetLabel');

  const backupCard = stackCards[2];
  backupCard.querySelector('h3').textContent = tr('backupTitle');
  backupCard.querySelector('p').textContent = tr('backupDesc');
  document.getElementById('exportDataBtn').textContent = tr('exportJsonBtn');
  const importLabel = document.querySelector('.file-upload-btn');
  const importInput = document.getElementById('importDataInput');
  importLabel.textContent = tr('importJsonBtn');
  importLabel.appendChild(importInput);

  // Footer & Auth Modal
  document.querySelector('.app-footer p').textContent = tr('footerText');
  document.getElementById('authModalTitle').textContent = tr('authModalTitle');
  document.querySelector('#authModal .muted-text').textContent = tr('authModalDesc');
  document.getElementById('guestLoginBtn').textContent = tr('guestLoginBtn');
  document.querySelector('#authModal .divider span').textContent = tr('authDivider');
  document.querySelector('label[for="loginUsername"]').textContent = tr('loginUsernameLabel');
  document.getElementById('loginUsername').placeholder = tr('loginUsernamePlaceholder');
  document.querySelector('label[for="loginPin"]').textContent = tr('loginPinLabel');
  document.getElementById('loginPin').placeholder = tr('loginPinPlaceholder');
  document.querySelector('#localLoginForm button[type="submit"]').textContent = tr('loginSubmitBtn');
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  state.lang = lang;
  saveLang(lang);
  applyStaticTranslations();
  renderAll();
}

// ============ Navigation & Modals ============
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });
  renderAll();
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// ============ Header & Guest Banner ============
function renderHeaderAndAuth() {
  const account = getCurrentAccount();
  const target = calculateMealTargets(account.profile);
  const mealLabel = locMap(MEAL_I18N, target.mealType);

  const summaryEl = document.getElementById('headerMealSummary');
  summaryEl.innerHTML = `
    <span>🍽️ <strong>${escapeHtml(mealLabel)} ${escapeHtml(tr('mealTargetShort'))}</strong>: ${target.calories} kcal</span>
    <span class="muted-text">${escapeHtml(tr('macroShort', { p: target.proteinG, v: target.vegG, f: target.fruitG, s: target.stapleG }))}</span>
  `;

  const dot = document.getElementById('authBadgeDot');
  const label = document.getElementById('authButtonLabel');
  const banner = document.getElementById('guestBanner');
  if (account.isGuest) {
    dot.classList.add('guest');
    label.textContent = tr('authGuestLabel');
    banner.classList.remove('hidden');
  } else {
    dot.classList.remove('guest');
    label.textContent = `${tr('authUserPrefix')} ${account.displayName || account.username}`;
    banner.classList.add('hidden');
  }

  document.getElementById('fridgeCountBadge').textContent = String(account.fridge.length);

  const aiPill = document.getElementById('aiModeStatusPill');
  const isOllama = (state.aiConfig.baseUrl || '').includes('127.0.0.1') || (state.aiConfig.baseUrl || '').includes('localhost');
  if (state.aiConfig.enabled && state.aiConfig.baseUrl && (state.aiConfig.apiKey || isOllama)) {
    aiPill.textContent = tr('aiModeConnected', { model: state.aiConfig.model || 'LLM' });
    aiPill.className = 'pill pill-green';
  } else {
    aiPill.textContent = tr('aiModeFallback');
    aiPill.className = 'pill pill-soft';
  }
}

// ============ Tab 1: Today's Dashboard & Recommendations ============
function renderTodayTab() {
  const account = getCurrentAccount();
  const target = calculateMealTargets(account.profile);
  const mealLabel = locMap(MEAL_I18N, target.mealType);
  const goalLabel = locMap(GOAL_I18N, account.profile.goal || 'maintain');

  document.getElementById('todayTargetBar').innerHTML = `
    <div class="target-top-row">
      <div>
        <h2>${escapeHtml(tr('todayTargetTitle', { meal: mealLabel }))}</h2>
        <div class="target-meta">${escapeHtml(tr('todayTargetMeta', { bmr: target.bmr, daily: target.dailyCalories, goal: goalLabel }))}</div>
      </div>
      <button id="quickGoSettingsBtn" class="btn btn-sm btn-outline" type="button">${escapeHtml(tr('adjustProfileBtn'))}</button>
    </div>
    <div class="target-metrics-grid">
      <div class="metric-tile">
        <div class="metric-tile-label">${escapeHtml(tr('tileCalorie'))}</div>
        <div class="metric-tile-value">${target.calories} kcal</div>
        <div class="metric-tile-sub">${escapeHtml(tr('tileCalorieSub', { daily: target.dailyCalories }))}</div>
      </div>
      <div class="metric-tile">
        <div class="metric-tile-label">${escapeHtml(tr('tileProtein'))}</div>
        <div class="metric-tile-value">${target.proteinG} g</div>
        <div class="metric-tile-sub">${escapeHtml(tr('tileProteinSub', { daily: target.dailyProteinG }))}</div>
      </div>
      <div class="metric-tile">
        <div class="metric-tile-label">${escapeHtml(tr('tileVeg'))}</div>
        <div class="metric-tile-value">${target.vegG} g</div>
        <div class="metric-tile-sub">${escapeHtml(tr('tileVegSub', { daily: target.dailyVegG }))}</div>
      </div>
      <div class="metric-tile">
        <div class="metric-tile-label">${escapeHtml(tr('tileFruit'))}</div>
        <div class="metric-tile-value">${target.fruitG} g</div>
        <div class="metric-tile-sub">${escapeHtml(tr('tileFruitSub', { daily: target.dailyFruitG }))}</div>
      </div>
      <div class="metric-tile">
        <div class="metric-tile-label">${escapeHtml(tr('tileStaple'))}</div>
        <div class="metric-tile-value">${target.stapleG} g</div>
        <div class="metric-tile-sub">${escapeHtml(tr('tileStapleSub', { daily: target.dailyStapleG }))}</div>
      </div>
    </div>
  `;

  document.getElementById('quickGoSettingsBtn').addEventListener('click', () => switchTab('settings'));

  const aiSlot = document.getElementById('aiResultContainer');
  if (state.lastAiRecipe) {
    aiSlot.classList.remove('hidden');
    aiSlot.innerHTML = renderAiResultCard(state.lastAiRecipe, state.lastAiMeta, target);
    document.getElementById('saveAiRecipeBtn')?.addEventListener('click', saveCurrentAiRecipe);
    document.getElementById('viewAiRecipeDetailBtn')?.addEventListener('click', () => openRecipeModal(state.lastAiRecipe));
  } else {
    aiSlot.classList.add('hidden');
  }

  const cuisineVal = document.getElementById('todayCuisineFilter').value || '全部';
  const tempVal = document.getElementById('todayTempFilter').value || '全部';
  const onlyReady = document.getElementById('todayOnlyReadyToggle').checked;

  let matched = matchRecipes(getAllRecipes(), account.fridge, {
    assumeBasicSeasonings: account.assumeBasicSeasonings,
  });

  if (cuisineVal !== '全部') matched = matched.filter((r) => r.cuisine === cuisineVal);
  if (tempVal !== '全部') matched = matched.filter((r) => r.tempType === tempVal);
  if (onlyReady) matched = matched.filter((r) => r.matchInfo.isReady || r.matchInfo.missing.length <= 1);

  const grid = document.getElementById('todayRecipesGrid');
  if (matched.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted-text">${escapeHtml(tr('noMatchedRecipes'))}</p></div>`;
    return;
  }

  grid.innerHTML = matched.map((r) => renderRecipeCardHtml(r, true)).join('');
  bindRecipeCardButtons(grid, matched);
}

function renderAiResultCard(recipe, meta, target) {
  const loc = getLocRecipe(recipe);
  const sourceBadge =
    meta?.source === 'llm'
      ? `<span class="pill pill-green">${escapeHtml(tr('aiLlmBadge', { model: meta.model || '' }))}</span>`
      : `<span class="pill pill-warn">${escapeHtml(tr('aiFallbackBadge'))}</span>`;
  const noteText =
    meta?.source === 'llm'
      ? ''
      : meta?.llmError
      ? tr('llmErrNote', { err: meta.llmError })
      : tr('fallbackNote');
  const noteHtml = noteText ? `<p class="muted-text" style="margin-top:6px;">${escapeHtml(noteText)}</p>` : '';
  const n = recipe.nutritionPerServing || {};

  return `
    <div class="card" style="border: 2px solid var(--accent);">
      <div class="card-header-between">
        <div>
          <div class="ai-badge-row">
            ${sourceBadge}
            <span class="pill pill-soft">${escapeHtml(loc.cuisineLabel)}</span>
            <span class="pill ${recipe.tempType === '冷盘' ? 'pill-cool' : 'pill-accent'}">${escapeHtml(loc.tempLabel)}</span>
          </div>
          <h3 style="margin-top:8px;">${escapeHtml(loc.title)}</h3>
          <p class="muted-text">${escapeHtml(loc.description)}</p>
          ${noteHtml}
        </div>
        <div class="btn-row">
          <button id="viewAiRecipeDetailBtn" class="btn btn-sm btn-outline" type="button">${escapeHtml(tr('aiViewDetailBtn'))}</button>
          <button id="saveAiRecipeBtn" class="btn btn-sm btn-primary" type="button">${escapeHtml(tr('aiSaveBtn'))}</button>
        </div>
      </div>
      <div class="recipe-nutrition-strip" style="margin-top:12px;">
        <span>🔥 ~${n.calories || target.calories} kcal</span>
        <span>🥩 ${n.proteinG || 0}g</span>
        <span>🥬 ${n.vegG || 0}g</span>
        <span>🍚 ${n.stapleG || 0}g</span>
      </div>
    </div>
  `;
}

function renderRecipeCardHtml(recipe, showMatch = true) {
  const loc = getLocRecipe(recipe);
  const m = recipe.matchInfo;
  const tempClass = recipe.tempType === '冷盘' ? 'pill-cool' : recipe.tempType === '热菜' ? 'pill-accent' : 'pill-soft';

  let matchBox = '';
  if (showMatch && m) {
    let statusBadge = '';
    if (m.isReady) {
      statusBadge = `<span class="pill pill-green">${escapeHtml(tr('readyBadge'))}</span>`;
    } else if (m.isAlmost) {
      statusBadge = `<span class="pill pill-warn">${escapeHtml(tr('almostBadge', { n: m.missing.length }))}</span>`;
    } else {
      statusBadge = `<span class="pill pill-soft">${escapeHtml(tr('missingBadge', { n: m.missing.length }))}</span>`;
    }
    const expiringBadge = m.usesExpiring ? `<span class="pill pill-danger">${escapeHtml(tr('expiringBadge'))}</span>` : '';
    const missingNames = m.missing
      .map((i) => {
        const meta = INGREDIENT_MAP[i.id];
        return meta ? getLocIngredient(meta).name : i.name || i.id;
      })
      .slice(0, 4)
      .join(', ');

    matchBox = `
      <div class="recipe-match-box">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
          ${statusBadge}
          ${expiringBadge}
        </div>
        <div class="muted-text">
          ${m.isReady ? escapeHtml(tr('readyHint')) : escapeHtml(tr('missingHint', { items: missingNames }))}
        </div>
      </div>
    `;
  }

  const n = recipe.nutritionPerServing || {};
  const isCustom = recipe.id?.startsWith('ai-');

  return `
    <article class="recipe-card">
      <div>
        <div class="recipe-card-badges">
          <span class="pill pill-soft">${escapeHtml(loc.cuisineLabel)}</span>
          <span class="pill ${tempClass}">${escapeHtml(loc.tempLabel)}</span>
          <span class="pill pill-soft">⏱ ${escapeHtml(tr('minutesUnit', { m: recipe.prepMinutes || 15 }))}</span>
          ${isCustom ? `<span class="pill pill-green">${escapeHtml(tr('aiSavedBadge'))}</span>` : ''}
        </div>
        <h4>${escapeHtml(loc.title)}</h4>
        <p class="recipe-desc">${escapeHtml(loc.description)}</p>
      </div>
      ${matchBox}
      <div>
        <div class="recipe-nutrition-strip">
          <span>🔥 ${n.calories || 0} kcal</span>
          <span>🥩 ${n.proteinG || 0}g</span>
          <span>🥬 ${n.vegG || 0}g</span>
          <span>🍚 ${n.stapleG || 0}g</span>
        </div>
        <div style="margin-top:10px;display:flex;gap:8px;">
          <button class="btn btn-sm btn-primary btn-block open-recipe-btn" data-recipe-id="${escapeHtml(recipe.id)}" type="button">
            ${escapeHtml(tr('openRecipeBtn'))}
          </button>
          ${isCustom ? `<button class="btn btn-sm btn-ghost-danger delete-custom-recipe-btn" data-recipe-id="${escapeHtml(recipe.id)}" type="button">${escapeHtml(tr('delShortBtn'))}</button>` : ''}
        </div>
      </div>
    </article>
  `;
}

function bindRecipeCardButtons(container, list) {
  container.querySelectorAll('.open-recipe-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const recipe = list.find((r) => r.id === btn.dataset.recipeId);
      if (recipe) openRecipeModal(recipe);
    });
  });
  container.querySelectorAll('.delete-custom-recipe-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const account = getCurrentAccount();
      account.customRecipes = (account.customRecipes || []).filter((r) => r.id !== btn.dataset.recipeId);
      saveStore();
      showToast(tr('toastDeletedRecipe'));
      renderAll();
    });
  });
}

// ============ Tab 2: Fridge Management ============
function renderFridgeTab() {
  const account = getCurrentAccount();
  document.getElementById('assumeSeasoningsToggle').checked = account.assumeBasicSeasonings !== false;

  const dateInput = document.getElementById('addStorageDate');
  if (!dateInput.value) dateInput.value = todayIsoDate(0);

  renderQuickPickIngredients();
  renderFridgeItemsList();
}

function renderQuickPickIngredients() {
  const q = (document.getElementById('ingredientSearchInput').value || '').trim().toLowerCase();
  const candidates = INGREDIENTS.filter((item) => {
    if (!q) return item.category !== 'seasoning';
    const loc = getLocIngredient(item);
    return (
      loc.name.toLowerCase().includes(q) ||
      loc.aliases.some((a) => a.toLowerCase().includes(q)) ||
      loc.categoryLabel.toLowerCase().includes(q)
    );
  }).slice(0, 24);

  const box = document.getElementById('ingredientSearchResults');
  if (candidates.length === 0) {
    box.innerHTML = `<p class="muted-text">${escapeHtml(tr('noSearchMatchIng'))}</p>`;
    return;
  }

  box.innerHTML = candidates
    .map((item) => {
      const loc = getLocIngredient(item);
      const fridgeTag = item.fridgeDays > 0 ? tr('fridgeDaysTag', { d: item.fridgeDays }) : tr('roomTempTag');
      const freezerTag = item.freezerDays > 0 ? tr('freezerDaysTag', { d: item.freezerDays }) : tr('noFreezeTag');
      return `
        <button type="button" class="quick-pick-btn" data-add-ing="${item.id}">
          <span class="quick-pick-name">+ ${escapeHtml(loc.name)}</span>
          <span class="quick-pick-meta">${escapeHtml(fridgeTag)} · ${escapeHtml(freezerTag)}</span>
        </button>
      `;
    })
    .join('');

  box.querySelectorAll('[data-add-ing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const storage = document.getElementById('addStorageType').value;
      const addedAt = document.getElementById('addStorageDate').value || todayIsoDate(0);
      addFridgeItem(btn.dataset.addIng, storage, addedAt);
    });
  });
}

function addFridgeItem(id, storage = 'fridge', addedAt = todayIsoDate(0)) {
  const account = getCurrentAccount();
  const meta = INGREDIENT_MAP[id];
  if (!meta) return;
  const locName = getLocIngredient(meta).name;
  const locPlace = storage === 'freezer' ? tr('freezerBoxLabel') : tr('fridgeBoxLabel');

  const existingIdx = account.fridge.findIndex((i) => i.id === id && i.storage === storage);
  if (existingIdx >= 0) {
    account.fridge[existingIdx].addedAt = addedAt;
    showToast(tr('toastUpdatedFridge', { name: locName }));
  } else {
    account.fridge.unshift({ id, storage, addedAt });
    showToast(tr('toastAddedFridge', { name: locName, loc: locPlace }));
  }
  saveStore();
  renderAll();
}

function renderFridgeItemsList() {
  const account = getCurrentAccount();
  const container = document.getElementById('fridgeListContainer');
  const summary = document.getElementById('fridgeExpirySummary');

  if (account.fridge.length === 0) {
    summary.textContent = tr('fridgeEmptySummary');
    container.innerHTML = `<p class="muted-text">${escapeHtml(tr('fridgeEmptyList'))}</p>`;
    return;
  }

  let soonCount = 0;
  let expiredCount = 0;

  const enriched = account.fridge
    .map((item, index) => {
      const meta = INGREDIENT_MAP[item.id];
      const status = getStorageStatus(item, new Date(), state.lang);
      if (status.status === 'soon') soonCount += 1;
      if (status.status === 'expired') expiredCount += 1;
      return { item, index, meta, status };
    })
    .sort((a, b) => a.status.daysLeft - b.status.daysLeft);

  summary.textContent = tr('fridgeSummaryStats', {
    total: account.fridge.length,
    expired: expiredCount,
    soon: soonCount,
  });

  container.innerHTML = enriched
    .map(({ item, index, meta, status }) => {
      const loc = getLocIngredient(meta);
      const pillClass =
        status.status === 'expired'
          ? 'pill-danger'
          : status.status === 'soon'
          ? 'pill-warn'
          : status.status === 'warning'
          ? 'pill-soft'
          : 'pill-green';
      const storageLabel = item.storage === 'freezer' ? tr('freezerBoxLabel') : tr('fridgeBoxLabel');
      const maxTip = item.storage === 'freezer' ? loc.freezerLabel : loc.fridgeLabel;

      return `
        <div class="fridge-item-row status-${status.status}">
          <div class="fridge-item-main">
            <div class="fridge-item-title">
              <span>${escapeHtml(loc.name || item.id)}</span>
              <span class="pill ${item.storage === 'freezer' ? 'pill-cool' : 'pill-soft'}">${escapeHtml(storageLabel)}</span>
              <span class="pill ${pillClass}">${escapeHtml(status.statusLabel)}</span>
            </div>
            <div class="muted-text">
              ${escapeHtml(tr('fridgeItemMeta', { date: item.addedAt, tip: maxTip }))}
            </div>
          </div>
          <div class="fridge-item-actions">
            <button class="btn btn-sm btn-outline toggle-storage-btn" data-idx="${index}" type="button">
              ${escapeHtml(item.storage === 'freezer' ? tr('switchToFridge') : tr('switchToFreezer'))}
            </button>
            <button class="btn btn-sm btn-ghost-danger remove-fridge-btn" data-idx="${index}" type="button">${escapeHtml(tr('removeBtn'))}</button>
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('.toggle-storage-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const item = account.fridge[idx];
      if (!item) return;
      item.storage = item.storage === 'freezer' ? 'fridge' : 'freezer';
      saveStore();
      renderAll();
    });
  });

  container.querySelectorAll('.remove-fridge-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      account.fridge.splice(idx, 1);
      saveStore();
      renderAll();
    });
  });
}

// ============ Tab 3: Global Recipes ============
function renderGlobalRecipesTab() {
  const account = getCurrentAccount();
  const q = (document.getElementById('globalRecipeSearch').value || '').trim().toLowerCase();
  const cuisine = document.getElementById('globalCuisineFilter').value || '全部';
  const temp = document.getElementById('globalTempFilter').value || '全部';

  let list = matchRecipes(getAllRecipes(), account.fridge, {
    assumeBasicSeasonings: account.assumeBasicSeasonings,
  });

  if (cuisine !== '全部') list = list.filter((r) => r.cuisine === cuisine);
  if (temp !== '全部') list = list.filter((r) => r.tempType === temp);
  if (q) {
    list = list.filter((r) => {
      const loc = getLocRecipe(r);
      const ingText = (r.ingredients || [])
        .map((i) => {
          const meta = INGREDIENT_MAP[i.id];
          return meta ? `${meta.name} ${getLocIngredient(meta).name}` : i.name || '';
        })
        .join(' ');
      return (
        loc.title.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        loc.cuisineLabel.toLowerCase().includes(q) ||
        ingText.toLowerCase().includes(q)
      );
    });
  }

  const grid = document.getElementById('globalRecipesGrid');
  if (list.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted-text">${escapeHtml(tr('noGlobalMatch'))}</p></div>`;
    return;
  }
  grid.innerHTML = list.map((r) => renderRecipeCardHtml(r, true)).join('');
  bindRecipeCardButtons(grid, list);
}

// ============ Tab 4: Storage Guide ============
function renderStorageGuideTab() {
  const q = (document.getElementById('storageSearchInput').value || '').trim().toLowerCase();
  const cat = document.getElementById('storageCategoryFilter').value || 'all';

  const filtered = INGREDIENTS.filter((item) => {
    if (cat !== 'all' && item.category !== cat) return false;
    if (!q) return true;
    const loc = getLocIngredient(item);
    return (
      loc.name.toLowerCase().includes(q) ||
      loc.aliases.some((a) => a.toLowerCase().includes(q)) ||
      loc.storageTip.toLowerCase().includes(q)
    );
  });

  const grid = document.getElementById('storageGuideGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted-text">${escapeHtml(tr('noStorageMatch'))}</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const loc = getLocIngredient(item);
      return `
        <article class="storage-card">
          <div>
            <div class="storage-card-header">
              <div>
                <h4>${escapeHtml(loc.name)}</h4>
                <span class="muted-text">${escapeHtml(loc.categoryLabel)}</span>
              </div>
              <button class="btn btn-sm btn-outline quick-store-add" data-id="${item.id}" type="button">${escapeHtml(tr('addToFridgeQuick'))}</button>
            </div>
            <div class="storage-durations" style="margin-top:10px;">
              <div class="duration-box fridge">
                <strong>${escapeHtml(tr('fridgeBoxLabel'))}</strong>
                <span>${escapeHtml(loc.fridgeLabel)}</span>
              </div>
              <div class="duration-box freezer">
                <strong>${escapeHtml(tr('freezerBoxLabel'))}</strong>
                <span>${escapeHtml(loc.freezerLabel)}</span>
              </div>
            </div>
            <p class="muted-text" style="margin-top:10px;">💡 ${escapeHtml(loc.storageTip)}</p>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.quick-store-add').forEach((btn) => {
    btn.addEventListener('click', () => addFridgeItem(btn.dataset.id, 'fridge', todayIsoDate(0)));
  });
}

// ============ Tab 5: Settings & AI ============
function renderSettingsTab() {
  const account = getCurrentAccount();
  const p = account.profile;

  document.getElementById('profGender').value = p.gender;
  document.getElementById('profAge').value = p.age;
  document.getElementById('profHeight').value = p.heightCm;
  document.getElementById('profWeight').value = p.weightKg;
  document.getElementById('profActivity').value = p.activity;
  document.getElementById('profGoal').value = p.goal;

  document.querySelectorAll('#mealTypeSelector button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.meal === p.mealType);
  });

  const target = calculateMealTargets(p);
  const mealLabel = locMap(MEAL_I18N, target.mealType);
  document.getElementById('settingsTargetPreview').innerHTML = `
    <strong>${escapeHtml(tr('settingsPreviewTitle', { meal: mealLabel }))}</strong>
    <div style="margin-top:6px;">
      ${tr('settingsPreviewLine1', { bmr: target.bmr, tdee: target.tdee, daily: target.dailyCalories })}
    </div>
    <div style="margin-top:6px;">
      ${tr('settingsPreviewLine2', { cal: target.calories, p: target.proteinG, v: target.vegG, f: target.fruitG, s: target.stapleG })}
    </div>
    <div style="margin-top:4px;">
      ${tr('settingsPreviewLine3', { daily: target.dailyCalories, dp: target.dailyProteinG, dv: target.dailyVegG, df: target.dailyFruitG, ds: target.dailyStapleG })}
    </div>
  `;

  document.getElementById('aiEnabledToggle').checked = Boolean(state.aiConfig.enabled);
  document.getElementById('aiBaseUrl').value = state.aiConfig.baseUrl || '';
  document.getElementById('aiModelName').value = state.aiConfig.model || '';
  document.getElementById('aiApiKey').value = state.aiConfig.apiKey || '';
}

// ============ Recipe Detail Modal ============
function openRecipeModal(recipe) {
  const account = getCurrentAccount();
  const loc = getLocRecipe(recipe);
  const target = calculateMealTargets(account.profile);
  const cmp = compareRecipeToTarget(recipe, target, state.lang);
  const fridgeIds = new Set(account.fridge.map((i) => i.id));
  const fridgeNames = new Set(account.fridge.map((i) => (INGREDIENT_MAP[i.id]?.name || i.id).toLowerCase()));

  const ingItemsHtml = (recipe.ingredients || [])
    .map((ing) => {
      const meta =
        INGREDIENT_MAP[ing.id] ||
        INGREDIENTS.find((item) => item.name === ing.name || item.aliases.includes(ing.name));
      const locIng = meta ? getLocIngredient(meta) : null;
      const name = locIng ? locIng.name : ing.name || ing.id;
      const isSeasoning = meta?.category === 'seasoning' || String(ing.name || '').includes('基础调味');
      const haveIt =
        fridgeIds.has(meta?.id || ing.id) ||
        fridgeNames.has(String(meta?.name || ing.name || '').toLowerCase()) ||
        (account.assumeBasicSeasonings && isSeasoning);
      const storageNote = meta
        ? meta.fridgeDays > 0
          ? tr('fridgeDaysTag', { d: meta.fridgeDays })
          : tr('roomTempTag')
        : '';

      const displayAmt =
        state.lang === 'zh'
          ? ing.displayAmount || `${ing.amountG || ''}g`
          : ing.amountG
          ? `${ing.amountG}g`
          : ing.displayAmount || '';

      return `
        <div class="ingredient-check-item ${haveIt ? 'have' : 'missing'}">
          <div>
            <strong>${haveIt ? '✓' : '○'} ${escapeHtml(name)}</strong>
            ${ing.optional ? `<span class="muted-text">${escapeHtml(tr('optionalTag'))}</span>` : ''}
            <div class="muted-text" style="font-size:11px;">${escapeHtml(storageNote)}</div>
          </div>
          <span>${escapeHtml(displayAmt)}</span>
        </div>
      `;
    })
    .join('');

  const compareHtml = cmp.fields
    .map(
      (f) => `
      <div class="compare-box">
        <div class="muted-text">${escapeHtml(f.label)}</div>
        <div>${tr('compareItemLabel', { actual: f.actual, target: f.target })}</div>
      </div>
    `
    )
    .join('');

  const tipsHtml =
    cmp.tips.length > 0
      ? `<ul style="margin:8px 0 0;padding-left:18px;font-size:13px;">${cmp.tips
          .map((tip) => `<li>${escapeHtml(tip)}</li>`)
          .join('')}</ul>`
      : `<p class="muted-text" style="margin-top:8px;">${escapeHtml(tr('modalBalancedOk'))}</p>`;

  const stepsHtml = (loc.steps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const mealLabel = locMap(MEAL_I18N, target.mealType);

  document.getElementById('recipeModalBody').innerHTML = `
    <div>
      <div class="recipe-card-badges">
        <span class="pill pill-soft">${escapeHtml(loc.cuisineLabel)}</span>
        <span class="pill ${recipe.tempType === '冷盘' ? 'pill-cool' : 'pill-accent'}">${escapeHtml(loc.tempLabel)}</span>
        <span class="pill pill-soft">⏱ ${escapeHtml(tr('minutesUnit', { m: recipe.prepMinutes || 15 }))}</span>
        <span class="pill pill-soft">${escapeHtml(tr('modalDifficulty', { d: loc.difficultyLabel }))}</span>
      </div>
      <h2 id="modalRecipeTitle" style="margin:6px 0;">${escapeHtml(loc.title)}</h2>
      <p class="muted-text">${escapeHtml(loc.description)}</p>
    </div>

    <div class="recipe-detail-section">
      <h4>${escapeHtml(tr('modalNutritionHeading', { meal: mealLabel, actual: cmp.calories, target: cmp.targetCalories }))}</h4>
      <div class="nutrition-compare-grid">${compareHtml}</div>
      ${tipsHtml}
      ${loc.portionAdvice ? `<p style="margin:8px 0 0;font-size:13px;color:var(--primary);">💡 ${escapeHtml(loc.portionAdvice)}</p>` : ''}
    </div>

    <div class="recipe-detail-section">
      <h4>${escapeHtml(tr('modalIngredientsHeading'))}</h4>
      <div class="ingredient-check-list">${ingItemsHtml}</div>
    </div>

    <div class="recipe-detail-section">
      <h4>${escapeHtml(tr('modalStepsHeading'))}</h4>
      <ol class="steps-list">${stepsHtml}</ol>
    </div>
  `;

  openModal('recipeModal');
}

// ============ AI Generation ============
async function generateAiRecipe() {
  const btn = document.getElementById('aiGenerateBtn');
  const account = getCurrentAccount();
  const target = calculateMealTargets(account.profile);

  const ingredientsPayload = account.fridge.map((item) => {
    const meta = INGREDIENT_MAP[item.id];
    const locName = meta ? getLocIngredient(meta).name : item.id;
    return {
      id: item.id,
      name: locName,
      names: meta
        ? {
            en: INGREDIENT_I18N[meta.id]?.en?.name || meta.name,
            zh: meta.name,
            fr: INGREDIENT_I18N[meta.id]?.fr?.name || meta.name,
          }
        : undefined,
      category: meta?.category || 'vegetable',
      storage: item.storage === 'freezer' ? 'freezer' : 'fridge',
    };
  });

  btn.disabled = true;
  btn.textContent = tr('aiGeneratingBtn');

  try {
    const payload = {
      lang: state.lang,
      ingredients: ingredientsPayload,
      cuisinePreference: document.getElementById('aiCuisineSelect').value,
      tempPreference: document.getElementById('aiTempSelect').value,
      mealType: locMap(MEAL_I18N, target.mealType),
      extraPrompt: document.getElementById('aiExtraInput').value,
      nutritionTarget: target,
      aiConfig: state.aiConfig,
    };
    let data = null;
    try {
      const res = await fetch('./api/ai/generate-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        data = await res.json();
      }
    } catch {
      // Static deployment (e.g. GitHub Pages / Vercel) without Python server
    }

    if (!data || !data.recipe) {
      data = {
        source: 'local-fallback',
        recipe: synthesizeClientRecipe(payload),
      };
    }

    state.lastAiRecipe = data.recipe;
    state.lastAiMeta = { source: data.source, model: data.model, llmError: data.llmError };
    renderTodayTab();
    showToast(data.source === 'llm' ? tr('toastGenLlmOk') : tr('toastGenFallbackOk'));
  } catch (err) {
    showToast(tr('toastGenError', { err: err.message }));
  } finally {
    btn.disabled = false;
    btn.textContent = tr('aiGenerateBtn');
  }
}

function saveCurrentAiRecipe() {
  if (!state.lastAiRecipe) return;
  const account = getCurrentAccount();
  account.customRecipes = account.customRecipes || [];
  if (account.customRecipes.some((r) => r.id === state.lastAiRecipe.id)) {
    showToast(tr('toastAlreadySavedAi'));
    return;
  }
  account.customRecipes.unshift(state.lastAiRecipe);
  saveStore();
  showToast(tr('toastSavedAi'));
  renderAll();
}

// ============ Auth / Multi-Account ============
function renderAuthModalAccounts() {
  const container = document.getElementById('savedAccountsSection');
  const accounts = Object.values(state.store.accounts);
  if (accounts.length === 0) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = `
    <div style="font-size:12.5px;font-weight:600;color:var(--text-muted);">${escapeHtml(tr('savedAccountsTitle'))}</div>
    ${accounts
      .map((acc) => {
        const isCurrent = acc.username === state.store.activeUsername;
        const accLabel = acc.isGuest && state.lang === 'en' ? 'Guest Demo' : acc.isGuest && state.lang === 'fr' ? 'Visiteur Démo' : acc.displayName || acc.username;
        return `
          <div class="account-chip">
            <div>
              <strong>${escapeHtml(accLabel)}</strong>
              <span class="muted-text">(${escapeHtml(tr('itemsCountTag', { n: acc.fridge.length }))})</span>
            </div>
            <div style="display:flex;gap:6px;">
              ${
                isCurrent
                  ? `<span class="pill pill-green">${escapeHtml(tr('currentProfilePill'))}</span>`
                  : `<button class="btn btn-sm btn-outline switch-acc-btn" data-user="${escapeHtml(acc.username)}" type="button">${escapeHtml(tr('switchProfileBtn'))}</button>`
              }
            </div>
          </div>
        `;
      })
      .join('')}
  `;

  container.querySelectorAll('.switch-acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetAcc = state.store.accounts[btn.dataset.user];
      if (!targetAcc) return;
      if (targetAcc.pin) {
        const entered = window.prompt(tr('promptPin', { name: targetAcc.displayName }));
        if (entered !== targetAcc.pin) {
          showToast(tr('toastWrongPin'));
          return;
        }
      }
      state.store.activeUsername = targetAcc.username;
      saveStore();
      closeModal('authModal');
      showToast(tr('toastWelcomeBack', { name: targetAcc.displayName }));
      renderAll();
    });
  });
}

// ============ Event Binding ============
function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  document.getElementById('headerMealSummary').addEventListener('click', () => switchTab('settings'));

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });

  const openAuth = () => {
    renderAuthModalAccounts();
    openModal('authModal');
  };
  document.getElementById('authButton').addEventListener('click', openAuth);
  document.getElementById('openLoginFromBanner').addEventListener('click', openAuth);

  document.getElementById('guestLoginBtn').addEventListener('click', () => {
    if (!state.store.accounts.guest) {
      state.store.accounts.guest = createInitialStore().accounts.guest;
    }
    state.store.activeUsername = 'guest';
    saveStore();
    closeModal('authModal');
    showToast(tr('toastGuestWelcome'));
    renderAll();
  });

  document.getElementById('localLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawName = document.getElementById('loginUsername').value.trim();
    const pin = document.getElementById('loginPin').value.trim();
    if (!rawName) return;

    const key = rawName.toLowerCase();
    const existing = state.store.accounts[key];
    if (existing) {
      if (existing.pin && existing.pin !== pin) {
        showToast(tr('toastWrongPin'));
        return;
      }
      state.store.activeUsername = key;
      showToast(tr('toastWelcomeBack', { name: existing.displayName }));
    } else {
      state.store.accounts[key] = {
        username: key,
        displayName: rawName,
        isGuest: false,
        pin,
        profile: { ...DEFAULT_PROFILE },
        fridge: createSampleFridge(),
        assumeBasicSeasonings: true,
        customRecipes: [],
      };
      state.store.activeUsername = key;
      showToast(tr('toastProfileCreated', { name: rawName }));
    }
    document.getElementById('localLoginForm').reset();
    saveStore();
    closeModal('authModal');
    renderAll();
  });

  document.getElementById('todayCuisineFilter').addEventListener('change', renderTodayTab);
  document.getElementById('todayTempFilter').addEventListener('change', renderTodayTab);
  document.getElementById('todayOnlyReadyToggle').addEventListener('change', renderTodayTab);
  document.getElementById('aiGenerateBtn').addEventListener('click', generateAiRecipe);

  document.getElementById('ingredientSearchInput').addEventListener('input', renderQuickPickIngredients);
  document.getElementById('assumeSeasoningsToggle').addEventListener('change', (e) => {
    getCurrentAccount().assumeBasicSeasonings = e.target.checked;
    saveStore();
    renderAll();
  });
  document.getElementById('loadSampleFridgeBtn').addEventListener('click', () => {
    getCurrentAccount().fridge = createSampleFridge();
    saveStore();
    showToast(tr('toastSampleLoaded'));
    renderAll();
  });
  document.getElementById('clearFridgeBtn').addEventListener('click', () => {
    getCurrentAccount().fridge = [];
    saveStore();
    showToast(tr('toastFridgeCleared'));
    renderAll();
  });

  document.getElementById('globalRecipeSearch').addEventListener('input', renderGlobalRecipesTab);
  document.getElementById('globalCuisineFilter').addEventListener('change', renderGlobalRecipesTab);
  document.getElementById('globalTempFilter').addEventListener('change', renderGlobalRecipesTab);

  document.getElementById('storageSearchInput').addEventListener('input', renderStorageGuideTab);
  document.getElementById('storageCategoryFilter').addEventListener('change', renderStorageGuideTab);

  ['profGender', 'profAge', 'profHeight', 'profWeight', 'profActivity', 'profGoal'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      const p = getCurrentAccount().profile;
      p.gender = document.getElementById('profGender').value;
      p.age = Number(document.getElementById('profAge').value) || 28;
      p.heightCm = Number(document.getElementById('profHeight').value) || 170;
      p.weightKg = Number(document.getElementById('profWeight').value) || 65;
      p.activity = document.getElementById('profActivity').value;
      p.goal = document.getElementById('profGoal').value;
      saveStore();
      renderHeaderAndAuth();
      renderSettingsTab();
    });
  });

  document.querySelectorAll('#mealTypeSelector button').forEach((btn) => {
    btn.addEventListener('click', () => {
      getCurrentAccount().profile.mealType = btn.dataset.meal;
      saveStore();
      renderAll();
    });
  });

  document.querySelectorAll('.ai-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('aiBaseUrl').value = btn.dataset.url;
      document.getElementById('aiModelName').value = btn.dataset.model;
      document.getElementById('aiEnabledToggle').checked = true;
    });
  });

  document.getElementById('saveAiConfigBtn').addEventListener('click', () => {
    state.aiConfig = {
      enabled: document.getElementById('aiEnabledToggle').checked,
      baseUrl: document.getElementById('aiBaseUrl').value.trim(),
      model: document.getElementById('aiModelName').value.trim(),
      apiKey: document.getElementById('aiApiKey').value.trim(),
    };
    saveAiConfig();
    renderHeaderAndAuth();
    showToast(tr('toastAiSaved'));
  });

  document.getElementById('testAiConfigBtn').addEventListener('click', async () => {
    const resultEl = document.getElementById('aiTestResult');
    resultEl.textContent = tr('testingAi');
    const testCfg = {
      enabled: true,
      baseUrl: document.getElementById('aiBaseUrl').value.trim(),
      model: document.getElementById('aiModelName').value.trim(),
      apiKey: document.getElementById('aiApiKey').value.trim(),
    };
    try {
      const res = await fetch('/api/ai/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aiConfig: testCfg }),
      });
      const data = await res.json();
      if (data.ok) {
        resultEl.textContent = tr('testAiOk', { model: data.model });
      } else {
        resultEl.textContent = tr('testAiFail', { err: data.error });
      }
    } catch (err) {
      resultEl.textContent = tr('testAiFail', { err: err.message });
    }
  });

  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const account = getCurrentAccount();
    const blob = new Blob([JSON.stringify(account, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fridgechef-${account.username}-${todayIsoDate(0)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importDataInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = JSON.parse(text);
      if (!imported || !imported.profile || !Array.isArray(imported.fridge)) {
        throw new Error('Invalid JSON profile');
      }
      const key = (imported.username || `imported_${Date.now()}`).toLowerCase();
      state.store.accounts[key] = {
        ...imported,
        username: key,
        isGuest: false,
      };
      state.store.activeUsername = key;
      saveStore();
      showToast(tr('toastImported', { name: imported.displayName || key }));
      renderAll();
    } catch (err) {
      showToast(tr('toastImportError', { err: err.message }));
    } finally {
      e.target.value = '';
    }
  });
}

function renderAll() {
  renderHeaderAndAuth();
  if (state.activeTab === 'today') renderTodayTab();
  if (state.activeTab === 'fridge') renderFridgeTab();
  if (state.activeTab === 'recipes') renderGlobalRecipesTab();
  if (state.activeTab === 'storage') renderStorageGuideTab();
  if (state.activeTab === 'settings') renderSettingsTab();
}

// Boot
applyStaticTranslations();
bindEvents();
renderAll();
