import assert from 'node:assert/strict';
import {
  calculateMealTargets,
  compareRecipeToTarget,
  getStorageStatus,
  matchRecipes,
  synthesizeClientRecipe,
} from '../public/utils/nutrition.js';
import { RECIPES } from '../public/data/recipes.js';

// 1. Nutrition calculation tests (Mifflin-St Jeor + meal splitting + floor clamping)
{
  const maleLunch = calculateMealTargets({
    gender: 'male',
    heightCm: 175,
    weightKg: 70,
    age: 28,
    activity: 'light',
    goal: 'maintain',
    mealType: '午餐',
  });
  // BMR = 10*70 + 6.25*175 - 5*28 + 5 = 1659
  assert.equal(maleLunch.bmr, 1659);
  assert.equal(maleLunch.tdee, Math.round(1659 * 1.375));
  assert.ok(maleLunch.calories > 800 && maleLunch.calories < 1000);
  assert.ok(maleLunch.proteinG > 100 && maleLunch.vegG > 150 && maleLunch.stapleG > 150);

  // Female fat-loss calorie floor check (>= 1200 kcal daily)
  const femaleCut = calculateMealTargets({
    gender: 'female',
    heightCm: 155,
    weightKg: 45,
    age: 35,
    activity: 'sedentary',
    goal: 'lose',
    mealType: '早餐',
  });
  assert.equal(femaleCut.dailyCalories, 1200);
  assert.equal(femaleCut.calories, 360); // 30% breakfast
}

// 2. Storage expiry status tests across languages
{
  const now = new Date('2026-11-26T12:00:00Z');
  const fresh = getStorageStatus({ id: 'egg', storage: 'fridge', addedAt: '2026-11-25' }, now, 'en');
  assert.equal(fresh.status, 'fresh');
  assert.equal(fresh.daysLeft, 29);

  const soon = getStorageStatus({ id: 'chicken_breast', storage: 'fridge', addedAt: '2026-11-25' }, now, 'en');
  assert.equal(soon.status, 'soon');
  assert.equal(soon.daysLeft, 1);

  const expired = getStorageStatus({ id: 'chicken_breast', storage: 'fridge', addedAt: '2026-11-20' }, now, 'zh');
  assert.equal(expired.status, 'expired');
  assert.ok(expired.statusLabel.includes('已超建议期'));

  const noFreeze = getStorageStatus({ id: 'cucumber', storage: 'freezer', addedAt: '2026-11-25' }, now, 'fr');
  assert.equal(noFreeze.status, 'warning');
}

// 3. Recipe matching & priority scoring (ready + expiring boost + alias/name fallback)
{
  const now = new Date('2026-11-26T12:00:00Z');
  const fridge = [
    { id: 'tomato', storage: 'fridge', addedAt: '2026-11-25' },
    { id: 'egg', storage: 'fridge', addedAt: '2026-11-25' },
    { id: 'chicken_breast', storage: 'fridge', addedAt: '2026-11-25' }, // 1d left -> expiring soon
  ];

  const customAiRecipe = {
    id: 'ai-test-1',
    title: 'AI Chicken & Tomato',
    cuisine: '法餐',
    tempType: '热菜',
    ingredients: [
      { name: '鸡胸肉', amountG: 150 }, // resolved by name without id
      { id: 'tomato', amountG: 120 },
      { name: '基础调味', amountG: 10 },
    ],
    nutritionPerServing: { calories: 420, proteinG: 150, vegG: 120, fruitG: 0, stapleG: 0 },
  };

  const matched = matchRecipes([customAiRecipe, ...RECIPES], fridge, {
    assumeBasicSeasonings: true,
    nowDate: now,
  });

  const aiMatch = matched.find((r) => r.id === 'ai-test-1');
  assert.equal(aiMatch.matchInfo.isReady, true);
  assert.equal(aiMatch.matchInfo.usesExpiring, true);
  assert.equal(aiMatch.matchInfo.missing.length, 0);

  const tomatoEgg = matched.find((r) => r.id === 'cn_tomato_egg');
  assert.equal(tomatoEgg.matchInfo.isReady, true);
}

// 4. Nutrition comparison & client-side synthesis fallback
{
  const target = { calories: 600, proteinG: 140, vegG: 200, fruitG: 80, stapleG: 160 };
  const cmp = compareRecipeToTarget(RECIPES[0], target, 'en');
  assert.equal(cmp.fields.length, 4);
  assert.ok(cmp.tips.length > 0);

  const synth = synthesizeClientRecipe({
    lang: 'en',
    ingredients: [{ id: 'salmon', name: 'Salmon Fillet', category: 'protein' }],
    nutritionTarget: target,
  });
  assert.ok(synth.title.includes('AI Chef'));
  assert.equal(synth.ingredients[0].id, 'salmon');
}

console.log('All nutrition.js unit tests passed!');
