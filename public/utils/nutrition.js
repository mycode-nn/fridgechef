import { INGREDIENTS, INGREDIENT_MAP } from '../data/ingredients.js';
import { t } from '../i18n.js';

export const ACTIVITY_LEVELS = {
  sedentary: { label: '久坐少动（办公室/居家）', factor: 1.2 },
  light: { label: '轻度活动（每周运动 1~3 次）', factor: 1.375 },
  moderate: { label: '中度活动（每周运动 3~5 次）', factor: 1.55 },
  active: { label: '高强度运动（每日训练/体力工作）', factor: 1.725 },
};

export const DIET_GOALS = {
  lose: { label: '温和减脂', calorieOffset: -350, proteinPerKg: 1.45, stapleRatio: 0.36 },
  maintain: { label: '均衡维持', calorieOffset: 0, proteinPerKg: 1.15, stapleRatio: 0.45 },
  gain: { label: '健康增肌', calorieOffset: 300, proteinPerKg: 1.65, stapleRatio: 0.48 },
};

export const MEAL_RATIOS = {
  早餐: 0.3,
  午餐: 0.4,
  晚餐: 0.3,
};

/**
 * Calculate BMR, TDEE, daily target and per-meal gram recommendations
 * for meat/protein, vegetables, fruit, and staple carbs.
 */
export function calculateMealTargets(profile) {
  const gender = profile.gender === 'female' ? 'female' : 'male';
  const height = clampNumber(profile.heightCm, 120, 230, 170);
  const weight = clampNumber(profile.weightKg, 30, 200, 62);
  const age = clampNumber(profile.age, 12, 100, 28);
  const activity = ACTIVITY_LEVELS[profile.activity] || ACTIVITY_LEVELS.light;
  const goal = DIET_GOALS[profile.goal] || DIET_GOALS.maintain;
  const mealType = MEAL_RATIOS[profile.mealType] ? profile.mealType : '午餐';
  const mealRatio = MEAL_RATIOS[mealType];

  // Mifflin-St Jeor
  const bmr = Math.round(
    10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161)
  );
  const tdee = Math.round(bmr * activity.factor);
  const minFloor = gender === 'male' ? 1450 : 1200;
  const dailyCalories = Math.max(minFloor, tdee + goal.calorieOffset);
  const mealCalories = Math.round(dailyCalories * mealRatio);

  // Convert pure protein need -> edible meat/egg/fish/tofu weight (approx 18g protein / 100g food)
  const dailyProteinPureG = weight * goal.proteinPerKg;
  const dailyProteinFoodG = Math.round((dailyProteinPureG / 0.18) * 0.9); // ~90% from main protein foods
  const proteinG = Math.max(60, Math.round(dailyProteinFoodG * mealRatio));

  // Vegetables: 420~550g daily depending on energy need; breakfast gets lighter portion
  const dailyVegG = Math.round(clampNumber(420 + (dailyCalories - 1600) * 0.08, 380, 600, 450));
  const vegShare = mealType === '早餐' ? 0.2 : 0.4;
  const vegG = Math.round(dailyVegG * vegShare);

  // Fruit: 220~320g daily
  const dailyFruitG = Math.round(clampNumber(220 + (dailyCalories - 1600) * 0.05, 200, 350, 250));
  const fruitG = Math.round(dailyFruitG * mealRatio);

  // Staple carbs (cooked rice / noodle equivalent, ~125 kcal per 100g)
  const dailyStapleG = Math.max(180, Math.round(((dailyCalories * goal.stapleRatio) / 125) * 100));
  const stapleCalories = mealCalories * goal.stapleRatio;
  const stapleG = Math.max(60, Math.round((stapleCalories / 125) * 100));

  return {
    bmr,
    tdee,
    dailyCalories,
    dailyProteinG: dailyProteinFoodG,
    dailyVegG,
    dailyFruitG,
    dailyStapleG,
    mealType,
    calories: mealCalories,
    proteinG,
    vegG,
    fruitG,
    stapleG,
  };
}

/**
 * Compute remaining shelf life in days for a stored fridge/freezer item.
 */
export function getStorageStatus(item, nowDate = new Date(), lang = 'en') {
  const meta = INGREDIENT_MAP[item.id];
  if (!meta) {
    return {
      maxDays: 5,
      daysElapsed: 0,
      daysLeft: 5,
      status: 'fresh',
      statusLabel: t(lang, 'statusUnknown'),
    };
  }

  const storage = item.storage === 'freezer' ? 'freezer' : 'fridge';
  const maxDays = storage === 'freezer' ? meta.freezerDays : meta.fridgeDays;

  if (!maxDays || maxDays <= 0) {
    return {
      maxDays: 0,
      daysElapsed: 0,
      daysLeft: 0,
      status: 'warning',
      statusLabel: storage === 'freezer' ? t(lang, 'statusNoFreeze') : t(lang, 'statusRoomTemp'),
    };
  }

  const added = item.addedAt ? new Date(item.addedAt) : new Date();
  const msPerDay = 86400000;
  const startUtc = Date.UTC(added.getFullYear(), added.getMonth(), added.getDate());
  const nowUtc = Date.UTC(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
  const daysElapsed = Math.max(0, Math.floor((nowUtc - startUtc) / msPerDay));
  const daysLeft = maxDays - daysElapsed;

  let status = 'fresh';
  let statusLabel = t(lang, 'statusFresh', { d: daysLeft });
  if (daysLeft <= 0) {
    status = 'expired';
    statusLabel =
      daysLeft === 0
        ? t(lang, 'statusToday')
        : t(lang, 'statusExpired', { d: Math.abs(daysLeft) });
  } else if (daysLeft <= 2 || daysLeft / maxDays <= 0.25) {
    status = 'soon';
    statusLabel = t(lang, 'statusSoon', { d: daysLeft });
  }

  return {
    maxDays,
    daysElapsed,
    daysLeft,
    status,
    statusLabel,
  };
}

function resolveIngredientId(ing) {
  if (ing.id && INGREDIENT_MAP[ing.id]) return ing.id;
  const rawName = (ing.name || '').trim().toLowerCase();
  if (!rawName) return ing.id || '';
  const exact = INGREDIENTS.find(
    (item) =>
      item.name.toLowerCase() === rawName ||
      item.aliases.some((a) => a.toLowerCase() === rawName)
  );
  if (exact) return exact.id;
  const partial = INGREDIENTS.find(
    (item) =>
      rawName.includes(item.name.toLowerCase()) ||
      item.aliases.some((a) => rawName.includes(a.toLowerCase()))
  );
  return partial ? partial.id : ing.id || '';
}

/**
 * Score & match recipes against the user's current fridge/pantry items.
 */
export function matchRecipes(recipes, fridgeItems, options = {}) {
  const { assumeBasicSeasonings = true, nowDate = new Date() } = options;

  const fridgeIdSet = new Set(fridgeItems.map((i) => i.id));
  const fridgeNameSet = new Set(
    fridgeItems.map((i) => (INGREDIENT_MAP[i.id]?.name || i.id).toLowerCase())
  );
  const expiringSoonIds = new Set(
    fridgeItems
      .filter((i) => {
        const st = getStorageStatus(i, nowDate);
        return st.status === 'soon' || st.status === 'expired';
      })
      .map((i) => i.id)
  );

  return recipes
    .map((recipe) => {
      const required = recipe.ingredients.filter((ing) => !ing.optional);
      const effectiveRequired = required.filter((ing) => {
        const resolvedId = resolveIngredientId(ing);
        const meta = INGREDIENT_MAP[resolvedId];
        if (assumeBasicSeasonings && meta && meta.category === 'seasoning') {
          return false;
        }
        if (assumeBasicSeasonings && (ing.name || '').includes('基础调味')) {
          return false;
        }
        return true;
      });

      const matched = [];
      const missing = [];
      let usesExpiring = false;

      for (const ing of effectiveRequired) {
        const resolvedId = resolveIngredientId(ing);
        const ingName = (ing.name || '').trim().toLowerCase();
        if (fridgeIdSet.has(resolvedId) || (ingName && fridgeNameSet.has(ingName))) {
          matched.push(ing);
          if (expiringSoonIds.has(resolvedId)) {
            usesExpiring = true;
          }
        } else {
          missing.push(ing);
        }
      }

      const totalCore = effectiveRequired.length || 1;
      const matchRatio = matched.length / totalCore;
      const isReady = missing.length === 0 && matched.length > 0;
      const isAlmost = missing.length > 0 && missing.length <= 2 && matched.length > 0;

      // Sort priority: exact match > uses expiring items > missing 1-2 > rest
      let score = matchRatio * 100;
      if (isReady) score += 40;
      if (usesExpiring) score += 25;
      score -= missing.length * 12;

      return {
        ...recipe,
        matchInfo: {
          matched,
          missing,
          matchRatio,
          isReady,
          isAlmost,
          usesExpiring,
          score,
        },
      };
    })
    .sort((a, b) => b.matchInfo.score - a.matchInfo.score);
}

/**
 * Compare a recipe's per-serving nutrition with user's per-meal target.
 */
export function compareRecipeToTarget(recipe, target, lang = 'en') {
  const n = recipe.nutritionPerServing || {};
  const labels = {
    en: { proteinG: 'Protein', vegG: 'Vegetables', fruitG: 'Fruit', stapleG: 'Staples' },
    zh: { proteinG: '肉蛋蛋白', vegG: '蔬菜', fruitG: '水果', stapleG: '主食' },
    fr: { proteinG: 'Protéines', vegG: 'Légumes', fruitG: 'Fruits', stapleG: 'Féculents' },
  }[lang] || { proteinG: 'Protein', vegG: 'Vegetables', fruitG: 'Fruit', stapleG: 'Staples' };

  const fields = [
    { key: 'proteinG', label: labels.proteinG, target: target.proteinG, actual: n.proteinG || 0 },
    { key: 'vegG', label: labels.vegG, target: target.vegG, actual: n.vegG || 0 },
    { key: 'fruitG', label: labels.fruitG, target: target.fruitG, actual: n.fruitG || 0 },
    { key: 'stapleG', label: labels.stapleG, target: target.stapleG, actual: n.stapleG || 0 },
  ];

  const tips = [];
  for (const f of fields) {
    const diff = f.target - f.actual;
    if (diff > 35) {
      if (lang === 'zh') {
        tips.push(`本菜${f.label}约 ${f.actual}g，距本顿目标(${f.target}g)还差约 ${diff}g，建议搭配补充。`);
      } else if (lang === 'fr') {
        tips.push(`Ce plat apporte ~${f.actual}g de ${f.label.toLowerCase()} (cible : ${f.target}g) ; ajoutez ~${diff}g en accompagnement.`);
      } else {
        tips.push(`This dish provides ~${f.actual}g of ${f.label.toLowerCase()} (${diff}g below your ${f.target}g target); consider adding a side.`);
      }
    } else if (diff < -45) {
      if (lang === 'zh') {
        tips.push(`本菜${f.label}偏高(${f.actual}g vs 目标 ${f.target}g)，可适当减量或分餐。`);
      } else if (lang === 'fr') {
        tips.push(`Apport en ${f.label.toLowerCase()} élevé (${f.actual}g vs cible ${f.target}g) : réduisez ou partagez la portion.`);
      } else {
        tips.push(`${f.label} is higher than target (${f.actual}g vs ${f.target}g); consider a slightly smaller portion.`);
      }
    }
  }

  return {
    calories: n.calories || 0,
    targetCalories: target.calories,
    fields,
    tips,
  };
}

function clampNumber(val, min, max, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

/**
 * Pure client-side recipe synthesis fallback (for static hosting like GitHub Pages / Vercel).
 */
export function synthesizeClientRecipe(payload) {
  const lang = ['en', 'zh', 'fr'].includes(payload.lang) ? payload.lang : 'en';
  const ingredients = payload.ingredients || [];
  const cuisine = payload.cuisinePreference && payload.cuisinePreference !== '不限' ? payload.cuisinePreference : '中餐';
  const tempType = payload.tempPreference && payload.tempPreference !== '不限' ? payload.tempPreference : '热菜';
  const mealType = payload.mealType || 'Lunch';
  const target = payload.nutritionTarget || {};

  const proteins = ingredients.filter((i) => i.category === 'protein');
  const vegs = ingredients.filter((i) => i.category === 'vegetable');
  const staples = ingredients.filter((i) => i.category === 'staple');
  const fruits = ingredients.filter((i) => i.category === 'fruit');

  const pItem = proteins[0];
  const vItems = vegs.slice(0, 2);
  const sItem = staples[0];
  const fItem = fruits[0];

  const getItemName = (item, targetLang) => {
    if (!item) return '';
    if (item.names && item.names[targetLang]) return item.names[targetLang];
    return item.name || item.id || '';
  };

  const meatG = Math.round(target.proteinG || 120);
  const vegG = Math.round(target.vegG || 180);
  const stapleG = Math.round(target.stapleG || 150);
  const fruitG = Math.round(target.fruitG || 80);
  const kcal = Math.round(target.calories || 550);

  const recipeIngredients = [];
  if (pItem) recipeIngredients.push({ id: pItem.id, name: pItem.name, amountG: meatG, displayAmount: `${meatG}g` });
  vItems.forEach((v) => {
    const g = Math.max(60, Math.round(vegG / Math.max(1, vItems.length)));
    recipeIngredients.push({ id: v.id, name: v.name, amountG: g, displayAmount: `${g}g` });
  });
  if (sItem) recipeIngredients.push({ id: sItem.id, name: sItem.name, amountG: stapleG, displayAmount: `${stapleG}g` });
  if (fItem) recipeIngredients.push({ id: fItem.id, name: fItem.name, amountG: fruitG, displayAmount: `${fruitG}g` });
  recipeIngredients.push({
    id: 'salt_pepper',
    name: lang === 'zh' ? '基础调味（油/盐/黑胡椒）' : lang === 'fr' ? 'Assaisonnement (huile, sel, poivre)' : 'Pantry Seasonings (oil, salt, pepper)',
    amountG: 10,
    displayAmount: lang === 'zh' ? '适量' : lang === 'fr' ? 'selon goût' : 'to taste',
    optional: true,
  });

  const buildLocaleCopy = (l) => {
    const names = [pItem, ...vItems, sItem].filter(Boolean).map((x) => getItemName(x, l));
    if (names.length === 0) {
      names.push(l === 'zh' ? '时蔬鸡蛋' : l === 'fr' ? 'Légumes & Œufs' : 'Seasonal Greens & Eggs');
    }
    const coreJoin = names.slice(0, 2).join(l === 'zh' ? '' : ' & ');
    if (l === 'zh') {
      return {
        title: `AI主厨定制·${coreJoin}`,
        desc: `基于冰箱现有食材（${names.join('、')}）合成的均衡家常菜谱。`,
        steps: [
          `准备食材：将${names.join('、')}洗净切配。`,
          `控制克重：蛋白约 ${meatG}g、蔬菜约 ${vegG}g。`,
          tempType === '冷盘' ? '焯水过凉后淋调味汁拌匀。' : '热锅少油先煎熟蛋白，再合入蔬菜快炒调味。',
          `搭配约 ${stapleG}g 主食与约 ${fruitG}g 水果完成均衡一餐。`,
        ],
        advice: `已按本顿目标配比：肉蛋 ${meatG}g、蔬菜 ${vegG}g、主食 ${stapleG}g。`,
      };
    }
    if (l === 'fr') {
      return {
        title: `Chef IA · ${coreJoin}`,
        desc: `Recette équilibrée générée à partir de votre frigo (${names.join(', ')}).`,
        steps: [
          `Préparez : lavez et coupez ${names.join(', ')}.`,
          `Respectez les portions : ~${meatG}g protéines et ~${vegG}g légumes.`,
          tempType === '冷盘' ? 'Blanchissez et rafraîchissez, puis assaisonnez.' : 'Saisissez les protéines puis faites revenir les légumes.',
          `Servez avec ~${stapleG}g de féculents et ~${fruitG}g de fruit.`,
        ],
        advice: `Calibré pour ce repas : ${meatG}g protéines, ${vegG}g légumes, ${stapleG}g féculents.`,
      };
    }
    return {
      title: `AI Chef · ${coreJoin}`,
      desc: `Custom balanced recipe synthesized from your fridge (${names.join(', ')}).`,
      steps: [
        `Prep: wash and cut ${names.join(', ')} into bite-sized pieces.`,
        `Portion: measure ~${meatG}g protein and ~${vegG}g vegetables.`,
        tempType === '冷盘'
          ? 'Blanch or chill crisp vegetables and toss with olive oil, citrus/vinegar, and protein.'
          : 'Sear protein in a lightly oiled skillet, then toss with vegetables until tender-crisp.',
        `Complete the plate with ~${stapleG}g staple carbs and ~${fruitG}g fresh fruit.`,
      ],
      advice: `Portioned for this meal: ~${meatG}g protein, ~${vegG}g veg, ~${stapleG}g staples.`,
    };
  };

  const i18n = {
    en: buildLocaleCopy('en'),
    zh: buildLocaleCopy('zh'),
    fr: buildLocaleCopy('fr'),
  };
  const activeCopy = i18n[lang];

  return {
    id: `ai-local-${Math.floor(10000 + Math.random() * 89999)}`,
    title: activeCopy.title,
    cuisine,
    tempType,
    mealTypes: [mealType],
    prepMinutes: tempType === '冷盘' ? 15 : 20,
    difficulty: lang === 'zh' ? '简单' : lang === 'fr' ? 'Facile' : 'Easy',
    description: activeCopy.desc,
    ingredients: recipeIngredients,
    nutritionPerServing: {
      calories: kcal,
      proteinG: pItem ? meatG : 40,
      vegG: vItems.length ? vegG : 80,
      fruitG: fItem ? fruitG : 0,
      stapleG: sItem ? stapleG : 0,
    },
    steps: activeCopy.steps,
    portionAdvice: activeCopy.advice,
    i18n,
  };
}
