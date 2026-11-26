// Trilingual translations for categories, cuisines, temp types, meal types, ingredients, and recipes

export const CATEGORY_I18N = {
  protein: { en: 'Meat, Eggs, Seafood & Tofu', zh: '肉禽蛋海鲜与豆制品', fr: 'Viandes, Œufs, Poissons & Tofu' },
  vegetable: { en: 'Fresh Vegetables', zh: '新鲜蔬菜', fr: 'Légumes frais' },
  fruit: { en: 'Fruits', zh: '水果', fr: 'Fruits' },
  staple: { en: 'Staples & Grains', zh: '主食与面点', fr: 'Féculents & Pains' },
  dairy: { en: 'Dairy & Cheese', zh: '乳制品与奶酪', fr: 'Produits laitiers & Fromages' },
  seasoning: { en: 'Pantry Seasonings & Sauces', zh: '基础调味与酱料', fr: 'Condiments & Sauces' },
};

export const CUISINE_I18N = {
  全部: { en: 'All', zh: '全部', fr: 'Toutes' },
  中餐: { en: 'Chinese', zh: '中餐', fr: 'Chinoise' },
  法餐: { en: 'French', zh: '法餐', fr: 'Française' },
  美式快餐: { en: 'American Fast Food', zh: '美式快餐', fr: 'Fast-Food US' },
  意餐: { en: 'Italian', zh: '意餐', fr: 'Italienne' },
  日韩: { en: 'Japanese & Korean', zh: '日韩', fr: 'Japonaise & Coréenne' },
  东南亚: { en: 'Southeast Asian', zh: '东南亚', fr: 'Asie du Sud-Est' },
};

export const TEMP_I18N = {
  全部: { en: 'All', zh: '全部', fr: 'Tous' },
  热菜: { en: 'Hot Dish', zh: '热菜', fr: 'Plat chaud' },
  冷盘: { en: 'Cold Dish', zh: '冷盘', fr: 'Plat froid' },
  汤羹: { en: 'Soup', zh: '汤羹', fr: 'Soupe' },
  主食: { en: 'Main Carb', zh: '主食', fr: 'Plat principal' },
};

export const MEAL_I18N = {
  早餐: { en: 'Breakfast', zh: '早餐', fr: 'Petit-déjeuner' },
  午餐: { en: 'Lunch', zh: '午餐', fr: 'Déjeuner' },
  晚餐: { en: 'Dinner', zh: '晚餐', fr: 'Dîner' },
};

export const DIFFICULTY_I18N = {
  简单: { en: 'Easy', zh: '简单', fr: 'Facile' },
  中等: { en: 'Medium', zh: '中等', fr: 'Moyen' },
  进阶: { en: 'Advanced', zh: '进阶', fr: 'Avancé' },
};

export const ACTIVITY_I18N = {
  sedentary: { en: 'Sedentary (Desk / Home)', zh: '久坐少动（办公室/居家）', fr: 'Sédentaire (Bureau / Maison)' },
  light: { en: 'Lightly Active (1–3x/wk)', zh: '轻度活动（每周运动 1~3 次）', fr: 'Légèrement actif (1–3x/sem)' },
  moderate: { en: 'Moderately Active (3–5x/wk)', zh: '中度活动（每周运动 3~5 次）', fr: 'Modérément actif (3–5x/sem)' },
  active: { en: 'Very Active (Daily training)', zh: '高强度运动（每日训练/体力工作）', fr: 'Très actif (Entraînement quotidien)' },
};

export const GOAL_I18N = {
  maintain: { en: 'Balanced Maintain', zh: '均衡维持', fr: 'Maintien équilibré' },
  lose: { en: 'Gentle Fat Loss', zh: '温和减脂', fr: 'Perte de gras douce' },
  gain: { en: 'Lean Muscle Gain', zh: '健康增肌', fr: 'Prise de muscle' },
};

export const INGREDIENT_I18N = {
  chicken_breast: {
    en: { name: 'Chicken Breast', aliases: ['chicken', 'poultry'], fridge: '1–2 days (0–4°C)', freezer: '3–6 months (-18°C)', tip: 'Pat dry and seal airtight in fridge; portion before freezing to avoid refreezing.' },
    fr: { name: 'Blanc de poulet', aliases: ['poulet', 'volaille'], fridge: '1–2 jours (0–4°C)', freezer: '3–6 mois (-18°C)', tip: 'Séchez au papier absorbant et filmez au frigo ; congelez en portions.' },
  },
  chicken_thigh: {
    en: { name: 'Chicken Thigh', aliases: ['chicken leg', 'drumstick'], fridge: '1–2 days', freezer: '6 months', tip: 'Squeeze air out of freezer bags; bone-in thighs retain moisture well.' },
    fr: { name: 'Cuisse de poulet', aliases: ['poulet'], fridge: '1–2 jours', freezer: '6 mois', tip: 'Chassez l’air du sac congélation pour éviter les brûlures du froid.' },
  },
  beef: {
    en: { name: 'Beef', aliases: ['steak', 'ground beef', 'chuck'], fridge: '2–3 days (vacuum up to 7d)', freezer: '4–6 months', tip: 'Ground beef keeps only 1–2 days in fridge; freeze unused portions promptly.' },
    fr: { name: 'Bœuf', aliases: ['steak', 'bœuf haché'], fridge: '2–3 jours (sous vide 7j)', freezer: '4–6 mois', tip: 'La viande hachée ne se garde que 1–2 jours au frigo ; congelez rapidement.' },
  },
  pork: {
    en: { name: 'Pork', aliases: ['pork loin', 'pork belly', 'ground pork'], fridge: '2–3 days', freezer: '4–5 months', tip: 'Sliced or ground pork spoils faster than whole cuts—freeze if not cooking today.' },
    fr: { name: 'Porc', aliases: ['échine', 'porc haché'], fridge: '2–3 jours', freezer: '4–5 mois', tip: 'La viande émincée ou hachée s’altère plus vite : congelez par portions.' },
  },
  bacon: {
    en: { name: 'Bacon', aliases: ['smoked bacon'], fridge: 'Unopened 2–4 wks / Opened 5–7d', freezer: '1–2 months', tip: 'Interleave strips with parchment paper before freezing for easy single-slice use.' },
    fr: { name: 'Bacon / Lardons', aliases: ['lard'], fridge: 'Ouvert 5–7 jours', freezer: '1–2 mois', tip: 'Séparez les tranches avec du papier cuisson avant de congeler.' },
  },
  egg: {
    en: { name: 'Eggs', aliases: ['chicken egg'], fridge: '3–5 weeks (pointed end down)', freezer: 'Do not freeze in shell', tip: 'Never wash shells before storing; whisked raw eggs can be frozen up to 1 month.' },
    fr: { name: 'Œufs', aliases: ['œuf'], fridge: '3–5 semaines', freezer: 'Ne pas congeler en coquille', tip: 'Ne lavez pas les coquilles avant stockage ; pointe vers le bas.' },
  },
  salmon: {
    en: { name: 'Salmon Fillet', aliases: ['salmon', 'fish'], fridge: '1–2 days', freezer: '2–3 months', tip: 'Pat dry, wrap tightly in film, and keep on the coldest bottom shelf.' },
    fr: { name: 'Pavé de saumon', aliases: ['saumon', 'poisson'], fridge: '1–2 jours', freezer: '2–3 mois', tip: 'Séchez la surface, filmez serré et placez dans la zone la plus froide.' },
  },
  shrimp: {
    en: { name: 'Shrimp / Prawns', aliases: ['prawns', 'shrimp'], fridge: '1–2 days', freezer: '3–4 months', tip: 'Freeze peeled shrimp submerged in a thin layer of water to prevent freezer burn.' },
    fr: { name: 'Crevettes', aliases: ['gambas'], fridge: '1–2 jours', freezer: '3–4 mois', tip: 'Congelez décortiquées avec un peu d’eau pour préserver la texture.' },
  },
  tuna_canned: {
    en: { name: 'Canned Tuna', aliases: ['tuna'], fridge: 'Pantry 2 yrs / Opened 2–3 days', freezer: 'Not recommended', tip: 'Once opened, transfer leftovers to a glass container before refrigerating.' },
    fr: { name: 'Thon en conserve', aliases: ['thon'], fridge: 'Ouvert 2–3 jours', freezer: 'Déconseillé', tip: 'Transférez dans un bocal en verre après ouverture avant de réfrigérer.' },
  },
  tofu: {
    en: { name: 'Tofu', aliases: ['silken tofu', 'firm tofu'], fridge: 'Opened 3–4 days (in water)', freezer: '1–2 months (spongy texture)', tip: 'Submerge opened tofu in clean water in a sealed box, changing water daily.' },
    fr: { name: 'Tofu', aliases: ['tofu ferme', 'tofu soyeux'], fridge: 'Ouvert 3–4 jours (dans l’eau)', freezer: '1–2 mois', tip: 'Couvrez d’eau fraîche dans une boîte fermée en changeant l’eau chaque jour.' },
  },
  tomato: {
    en: { name: 'Tomato', aliases: ['tomatoes', 'cherry tomato'], fridge: '5–7 days (ripe)', freezer: '2–3 months (for sauces)', tip: 'Ripen at room temp; frozen tomatoes slip their skins easily under warm water.' },
    fr: { name: 'Tomate', aliases: ['tomates'], fridge: '5–7 jours (mûres)', freezer: '2–3 mois (pour sauces)', tip: 'Laissez mûrir hors frigo ; congelées, la peau s’enlève facilement à l’eau chaude.' },
  },
  cucumber: {
    en: { name: 'Cucumber', aliases: ['cukes'], fridge: '5–7 days (crisper drawer)', freezer: 'Do not freeze', tip: 'Keep dry in a breathable bag in the crisper; avoid freezing cold spots.' },
    fr: { name: 'Concombre', aliases: ['concombres'], fridge: '5–7 jours', freezer: 'Ne pas congeler', tip: 'Essuyez bien et placez dans le bac à légumes, loin de la paroi froide.' },
  },
  lettuce: {
    en: { name: 'Lettuce', aliases: ['romaine', 'salad greens'], fridge: '4–6 days', freezer: 'Do not freeze', tip: 'Spin dry and wrap with a dry paper towel inside an airtight bag to stay crisp.' },
    fr: { name: 'Laitue / Salade', aliases: ['romaine', 'salade'], fridge: '4–6 jours', freezer: 'Ne pas congeler', tip: 'Essorez bien et glissez une feuille d’essuie-tout dans le sac pour absorber l’humidité.' },
  },
  broccoli: {
    en: { name: 'Broccoli', aliases: ['florets'], fridge: '5–7 days', freezer: '6–8 months (blanched)', tip: 'Blanch florets 1 min and shock in ice water before freezing for vibrant color.' },
    fr: { name: 'Brocoli', aliases: ['brocolis'], fridge: '5–7 jours', freezer: '6–8 mois (blanchi)', tip: 'Blanchissez 1 min et refroidissez à l’eau glacée avant de congeler.' },
  },
  potato: {
    en: { name: 'Potato', aliases: ['potatoes'], fridge: 'Cool pantry 2–4 wks / Cut 2d', freezer: 'Cooked/wedges 3 months', tip: 'Store whole potatoes in a dark, cool pantry (fridge turns starch sweet). Discard green sprouts.' },
    fr: { name: 'Pomme de terre', aliases: ['patate'], fridge: 'Frais & sombre 2–4 sem.', freezer: 'Cuites 3 mois', tip: 'Gardez au sec et à l’abri de la lumière plutôt qu’au frigo.' },
  },
  carrot: {
    en: { name: 'Carrot', aliases: ['carrots'], fridge: '2–3 weeks', freezer: '6 months (diced & blanched)', tip: 'Trim leafy green tops before refrigerating so moisture stays in the root.' },
    fr: { name: 'Carotte', aliases: ['carottes'], fridge: '2–3 semaines', freezer: '6 mois (blanchies)', tip: 'Coupez les fanes avant de réfrigérer pour garder les carottes croquantes.' },
  },
  onion: {
    en: { name: 'Onion', aliases: ['red onion', 'yellow onion'], fridge: 'Whole pantry 1 mo / Cut 7–10d', freezer: 'Chopped raw 3 months', tip: 'Store whole onions away from potatoes; double-seal cut halves in the fridge.' },
    fr: { name: 'Oignon', aliases: ['oignon rouge'], fridge: 'Entier sec 1 mois / Coupé 7–10j', freezer: 'Émincé 3 mois', tip: 'Ne stockez pas avec les pommes de terre ; emballez bien les moitiés coupées.' },
  },
  green_pepper: {
    en: { name: 'Bell / Green Pepper', aliases: ['pepper', 'capsicum'], fridge: '5–7 days', freezer: '3–4 months (sliced raw)', tip: 'Store unwashed and dry; slice raw into freezer bags for stir-fries anytime.' },
    fr: { name: 'Poivron', aliases: ['poivron vert'], fridge: '5–7 jours', freezer: '3–4 mois (émincé)', tip: 'Conservez sec sans laver ; se congèle facilement en lanières crues.' },
  },
  spinach: {
    en: { name: 'Spinach', aliases: ['greens'], fridge: '3–4 days', freezer: '6 months (blanched)', tip: 'Eat within 3 days fresh, or blanch 20s and squeeze dry into portions to freeze.' },
    fr: { name: 'Épinards', aliases: ['épinard'], fridge: '3–4 jours', freezer: '6 mois (blanchis)', tip: 'Consommez vite frais, ou blanchissez 20s et pressez avant congélation.' },
  },
  mushroom: {
    en: { name: 'Mushrooms', aliases: ['button mushroom', 'shiitake'], fridge: '4–5 days (paper bag)', freezer: '3–4 months (sautéed)', tip: 'Store in a brown paper bag rather than plastic so mushrooms do not turn slimy.' },
    fr: { name: 'Champignons', aliases: ['champignon de Paris'], fridge: '4–5 jours (sac papier)', freezer: '3–4 mois (poêlés)', tip: 'Utilisez un sac en papier pour éviter la condensation et le ramollissement.' },
  },
  eggplant: {
    en: { name: 'Eggplant / Aubergine', aliases: ['aubergine'], fridge: '4–5 days', freezer: '2 months (cooked)', tip: 'Sensitive to frost—wrap in paper and keep away from the fridge back wall.' },
    fr: { name: 'Aubergine', aliases: ['aubergines'], fridge: '4–5 jours', freezer: '2 mois (cuite)', tip: 'Enveloppez de papier dans le bac à légumes loin du froid direct.' },
  },
  asparagus: {
    en: { name: 'Asparagus', aliases: ['green asparagus'], fridge: '3–5 days', freezer: '5 months (blanched)', tip: 'Stand upright in a glass with 2 cm of water and cover loosely with a bag.' },
    fr: { name: 'Asperges', aliases: ['asperge'], fridge: '3–5 jours', freezer: '5 mois (blanchies)', tip: 'Placez debout dans un verre avec un fond d’eau et un sachet par-dessus.' },
  },
  avocado: {
    en: { name: 'Avocado', aliases: ['avocados'], fridge: 'Ripe 3–4 days', freezer: '3 months (cubed + lemon)', tip: 'Ripen at room temp; brush cut halves with lemon juice and wrap tightly.' },
    fr: { name: 'Avocat', aliases: ['avocats'], fridge: 'Mûr 3–4 jours', freezer: '3 mois (avec citron)', tip: 'Mûrissez à température ambiante ; citronnez l’avocat entamé pour éviter l’oxydation.' },
  },
  peanut: {
    en: { name: 'Peanuts', aliases: ['nuts', 'roasted peanuts'], fridge: '3 months (sealed)', freezer: '6 months', tip: 'Cold storage keeps nut oils fresh and prevents rancidity.' },
    fr: { name: 'Cacahuètes', aliases: ['arachides'], fridge: '3 mois (hermétique)', freezer: '6 mois', tip: 'Le froid préserve les lipides et évite le rancissement.' },
  },
  black_fungus: {
    en: { name: 'Wood Ear Mushroom', aliases: ['black fungus'], fridge: 'Dried 1 yr / Soaked 1–2 days max', freezer: '1 month (cooked)', tip: '⚠️ Never leave soaked wood ear at room temperature for long; cook promptly.' },
    fr: { name: 'Champignons noirs', aliases: ['oreilles de Judas'], fridge: 'Secs 1 an / Réhydratés 1–2j max', freezer: '1 mois (cuits)', tip: '⚠️ Ne laissez jamais tremper longtemps à température ambiante ; cuisez rapidement.' },
  },
  kimchi: {
    en: { name: 'Kimchi', aliases: ['fermented cabbage'], fridge: '1–3 months', freezer: 'Not recommended', tip: 'Use clean utensils and press cabbage under brine before sealing.' },
    fr: { name: 'Kimchi', aliases: ['chou fermenté'], fridge: '1–3 mois', freezer: 'Déconseillé', tip: 'Utilisez des couverts propres et gardez le chou immergé dans son jus.' },
  },
  apple: {
    en: { name: 'Apple', aliases: ['apples'], fridge: '3–6 weeks', freezer: '6 months (sliced)', tip: 'Apples emit ethylene gas—bag separately from leafy greens.' },
    fr: { name: 'Pomme', aliases: ['pommes'], fridge: '3–6 semaines', freezer: '6 mois (en tranches)', tip: 'Les pommes dégagent de l’éthylène : isolez-les des légumes verts.' },
  },
  banana: {
    en: { name: 'Banana', aliases: ['bananas'], fridge: 'Pantry 3–5d / Fridge 3d (skin darkens)', freezer: '3 months (peeled)', tip: 'Peel and freeze overripe bananas in chunks for smoothies or nice cream.' },
    fr: { name: 'Banane', aliases: ['bananes'], fridge: 'Ambiant 3–5j / Frigo 3j', freezer: '3 mois (épluchée)', tip: 'Congelez les bananes très mûres sans peau pour vos smoothies.' },
  },
  lemon: {
    en: { name: 'Lemon / Lime', aliases: ['lime', 'citrus'], fridge: '2–3 weeks (cut 4 days)', freezer: '4 months (slices/juice cubes)', tip: 'Freeze leftover juice in ice cube trays for instant sauces and dressings.' },
    fr: { name: 'Citron', aliases: ['citron vert'], fridge: '2–3 semaines (coupé 4j)', freezer: '4 mois (tranches/jus)', tip: 'Congelez le jus restant en bac à glaçons pour assaisonner facilement.' },
  },
  blueberry: {
    en: { name: 'Blueberries / Berries', aliases: ['berries', 'strawberry'], fridge: '4–6 days (unwashed)', freezer: '6 months', tip: 'Wash berries only right before eating; moisture causes rapid mold.' },
    fr: { name: 'Myrtilles / Baies', aliases: ['fraises'], fridge: '4–6 jours (non lavées)', freezer: '6 mois', tip: 'Ne lavez les baies qu’au moment de les manger.' },
  },
  orange: {
    en: { name: 'Orange', aliases: ['citrus'], fridge: '2–3 weeks', freezer: 'Not recommended whole', tip: 'Store in a breathable mesh bag in the crisper drawer.' },
    fr: { name: 'Orange', aliases: ['clémentine'], fridge: '2–3 semaines', freezer: 'Déconseillé entier', tip: 'Gardez dans un filet aéré au bac à légumes.' },
  },
  rice: {
    en: { name: 'Rice (Dry / Cooked)', aliases: ['white rice', 'cooked rice'], fridge: 'Dry 6m / Cooked 1–2 days', freezer: 'Cooked 1 month', tip: 'Freeze leftover cooked rice flat in portions—microwaves back fluffy!' },
    fr: { name: 'Riz (Cru / Cuit)', aliases: ['riz blanc'], fridge: 'Cuit 1–2 jours', freezer: 'Cuit 1 mois', tip: 'Congelez le riz cuit en portions plates : il retrouve son moelleux au micro-ondes.' },
  },
  pasta: {
    en: { name: 'Pasta', aliases: ['spaghetti', 'noodles'], fridge: 'Dry 1–2 yrs / Cooked 3–4 days', freezer: 'Cooked al dente 2 months', tip: 'Toss cooked pasta with a drop of olive oil before refrigerating.' },
    fr: { name: 'Pâtes', aliases: ['spaghetti'], fridge: 'Cuites 3–4 jours', freezer: 'Al dente 2 mois', tip: 'Mélangez les pâtes cuites avec un filet d’huile d’olive avant stockage.' },
  },
  toast_bread: {
    en: { name: 'Sliced Toast Bread', aliases: ['bread', 'whole wheat bread'], fridge: 'Room temp 3–4 days (avoid fridge)', freezer: '2–3 months', tip: 'Fridge temperature stales bread fastest! Freeze extra slices and toast straight from frozen.' },
    fr: { name: 'Pain de mie', aliases: ['pain'], fridge: 'Ambiant 3–4j (évitez le frigo)', freezer: '2–3 mois', tip: 'Le frigo rassit le pain ; congelez les tranches et passez-les directement au grille-pain.' },
  },
  burger_bun: {
    en: { name: 'Burger Buns', aliases: ['brioche bun'], fridge: 'Room temp 3 days', freezer: '3 months (halved)', tip: 'Slice buns in half before freezing so they toast crisply in a pan.' },
    fr: { name: 'Pains burger', aliases: ['bun'], fridge: 'Ambiant 3 jours', freezer: '3 mois (coupés)', tip: 'Coupez en deux avant de congeler pour les toaster à la poêle.' },
  },
  baguette: {
    en: { name: 'Baguette', aliases: ['french bread'], fridge: 'Paper bag 1–2 days', freezer: '3 months (sliced)', tip: 'Mist frozen slices with water and bake 4 min at 180°C for a crisp crust.' },
    fr: { name: 'Baguette', aliases: ['pain français'], fridge: 'Sac papier 1–2 jours', freezer: '3 mois (tranchée)', tip: 'Humidifiez légèrement et passez au four 4 min à 180°C pour retrouver le croustillant.' },
  },
  oats: {
    en: { name: 'Rolled Oats', aliases: ['oatmeal'], fridge: 'Pantry 6–12m / Overnight 2d', freezer: '1 year', tip: 'Keep dry oats airtight; eat prepared overnight oats within 48 hours.' },
    fr: { name: 'Flocons d’avoine', aliases: ['avoine'], fridge: 'Sec 6–12 mois / Préparé 2j', freezer: '1 an', tip: 'Gardez au sec ; consommez l’overnight oats sous 48h.' },
  },
  milk: {
    en: { name: 'Milk', aliases: ['fresh milk'], fridge: '5–7 days (opened UHT 3–4d)', freezer: '1 month (for cooking)', tip: 'Store on middle/bottom fridge shelves rather than the warm fridge door.' },
    fr: { name: 'Lait', aliases: ['lait frais'], fridge: '5–7 jours (UHT ouvert 3–4j)', freezer: '1 mois (cuisine)', tip: 'Placez sur une étagère intérieure plutôt que dans la porte.' },
  },
  butter: {
    en: { name: 'Butter', aliases: ['unsalted butter'], fridge: '1–2 months', freezer: '6–9 months', tip: 'Cut into 10g cubes wrapped in parchment before freezing for easy cooking.' },
    fr: { name: 'Beurre', aliases: ['beurre doux'], fridge: '1–2 mois', freezer: '6–9 mois', tip: 'Découpez en dés de 10g avant de congeler pour doser facilement.' },
  },
  cream: {
    en: { name: 'Heavy Cream', aliases: ['whipping cream'], fridge: 'Opened 3–5 days', freezer: 'Not recommended', tip: 'Squeeze out air and wipe the spout clean before sealing upright.' },
    fr: { name: 'Crème liquide', aliases: ['crème fraîche'], fridge: 'Ouverte 3–5 jours', freezer: 'Déconseillé', tip: 'Refermez hermétiquement et gardez bien droit au froid.' },
  },
  cheese: {
    en: { name: 'Cheese', aliases: ['cheddar', 'mozzarella', 'parmesan'], fridge: 'Slices 1 mo / Shredded 2 wks', freezer: 'Shredded 3–4 months', tip: 'Shredded cheese molds quickly—freeze in portions and cook straight from frozen.' },
    fr: { name: 'Fromage', aliases: ['cheddar', 'mozzarella', 'parmesan'], fridge: 'Tranches 1 mois / Râpé 2 sem.', freezer: 'Râpé 3–4 mois', tip: 'Le fromage râpé moisit vite : congelez par sachets.' },
  },
  yogurt: {
    en: { name: 'Yogurt', aliases: ['greek yogurt'], fridge: 'Unopened 2–3 wks / Opened 3d', freezer: '1 month (frozen bites)', tip: 'Clear whey liquid on top is normal—just stir back in.' },
    fr: { name: 'Yaourt', aliases: ['yaourt grec'], fridge: 'Fermé 2–3 sem. / Ouvert 3j', freezer: '1 mois', tip: 'Le petit-lait en surface est normal : mélangez simplement.' },
  },
  garlic: {
    en: { name: 'Garlic', aliases: ['garlic cloves'], fridge: 'Whole pantry 1–2m / Peeled 2 wks', freezer: 'Minced 6 months', tip: 'Keep whole bulbs dry at room temp; freeze minced garlic flat in trays.' },
    fr: { name: 'Ail', aliases: ['gousse d’ail'], fridge: 'Entier sec 1–2 mois / Épluché 2 sem.', freezer: 'Haché 6 mois', tip: 'Conservez les têtes entières au sec ; l’ail haché se congèle très bien.' },
  },
  ginger: {
    en: { name: 'Ginger', aliases: ['fresh ginger'], fridge: '3 weeks (paper wrapped)', freezer: '6 months (sliced)', tip: 'Slice ginger and freeze flat—cook straight from frozen without thawing.' },
    fr: { name: 'Gingembre', aliases: ['gingembre frais'], fridge: '3 semaines', freezer: '6 mois (tranché)', tip: 'Coupez en lamelles et congelez : utilisable directement sans décongélation.' },
  },
  scallion: {
    en: { name: 'Scallion / Green Onion', aliases: ['spring onion'], fridge: '5–7 days', freezer: '4 months (chopped dry)', tip: 'Dry completely after washing before chopping and freezing so pieces stay loose.' },
    fr: { name: 'Ciboule / Oignon vert', aliases: ['ciboulette'], fridge: '5–7 jours', freezer: '4 mois (séché & ciselé)', tip: 'Séchez parfaitement avant de ciseler et congeler.' },
  },
  soy_sauce: {
    en: { name: 'Soy Sauce', aliases: ['light soy sauce'], fridge: 'Opened 6+ months', freezer: 'Not needed', tip: 'Refrigerate low-sodium soy sauce after opening for peak flavor.' },
    fr: { name: 'Sauce soja', aliases: ['soja'], fridge: 'Ouverte 6+ mois', freezer: 'Inutile', tip: 'Réfrigérez après ouverture pour préserver les arômes.' },
  },
  vinegar: {
    en: { name: 'Vinegar', aliases: ['rice vinegar', 'black vinegar'], fridge: 'Pantry / Fridge 1+ year', freezer: 'Not needed', tip: 'Keep capped away from direct sunlight.' },
    fr: { name: 'Vinaigre', aliases: ['vinaigre de riz'], fridge: '1+ an', freezer: 'Inutile', tip: 'À l’abri de la lumière.' },
  },
  cooking_oil: {
    en: { name: 'Cooking / Olive Oil', aliases: ['olive oil', 'vegetable oil'], fridge: 'Cool dark pantry 6–12 months', freezer: 'Not needed', tip: 'Do not refrigerate extra-virgin olive oil (cloudiness is harmless but thickens).' },
    fr: { name: 'Huile de cuisson / Olive', aliases: ['huile d’olive'], fridge: 'Placard sombre 6–12 mois', freezer: 'Inutile', tip: 'Gardez à l’abri de la chaleur et de la lumière.' },
  },
  salt_pepper: {
    en: { name: 'Salt & Black Pepper', aliases: ['sea salt', 'pepper'], fridge: 'Dry pantry 2+ years', freezer: 'Not needed', tip: 'Keep out of the fridge so moisture never clumps the salt.' },
    fr: { name: 'Sel & Poivre noir', aliases: ['sel', 'poivre'], fridge: 'Sec 2+ ans', freezer: 'Inutile', tip: 'Gardez au sec hors du réfrigérateur.' },
  },
  ketchup: {
    en: { name: 'Ketchup', aliases: ['tomato ketchup'], fridge: 'Opened 6 months', freezer: 'Not needed', tip: 'Refrigerate after opening to maintain color and freshness.' },
    fr: { name: 'Ketchup', aliases: ['sauce tomate'], fridge: 'Ouvert 6 mois', freezer: 'Inutile', tip: 'Conservez au réfrigérateur après ouverture.' },
  },
  mayo: {
    en: { name: 'Mayonnaise / Dressing', aliases: ['mayo'], fridge: 'Opened 2 months', freezer: 'Do not freeze', tip: 'Must be refrigerated once opened; freezing breaks the emulsion.' },
    fr: { name: 'Mayonnaise', aliases: ['mayo'], fridge: 'Ouverte 2 mois', freezer: 'Ne pas congeler', tip: 'Réfrigérez impérativement après ouverture ; la congélation fait tourner la sauce.' },
  },
  curry_paste: {
    en: { name: 'Curry Blocks / Teriyaki Sauce', aliases: ['curry', 'teriyaki'], fridge: 'Opened 3–6 months', freezer: 'Not needed', tip: 'Seal tightly in the fridge after opening to prevent mold.' },
    fr: { name: 'Curry / Sauce Teriyaki', aliases: ['curry'], fridge: 'Ouvert 3–6 mois', freezer: 'Inutile', tip: 'Refermez hermétiquement au réfrigérateur après ouverture.' },
  },
};

export const RECIPE_I18N = {
  cn_tomato_egg: {
    en: {
      title: 'Classic Tomato & Egg Stir-Fry',
      desc: 'Beloved Chinese comfort dish—sweet-tangy tomatoes folded with fluffy eggs.',
      steps: [
        'Cut tomatoes into wedges; beat eggs with a pinch of salt and 1 tbsp water for extra fluffiness.',
        'Scramble eggs in hot oil until softly set, then transfer out.',
        'Sauté tomatoes until saucy with a pinch of salt, return eggs, toss with scallions and serve.',
      ],
      advice: 'Pairs protein + veggies nicely; add a portion of steamed rice and extra greens for a full meal.',
    },
    fr: {
      title: 'Œufs brouillés aux tomates à la chinoise',
      desc: 'Grand classique familial chinois, doux et acidulé, prêt en 12 minutes.',
      steps: [
        'Coupez les tomates en quartiers ; battez les œufs avec une pincée de sel et 1 c. à s. d’eau.',
        'Faites brouiller les œufs dans l’huile chaude puis réservez.',
        'Faites revenir les tomates jusqu’à obtenir une sauce, remettez les œufs et parsemez de ciboule.',
      ],
      advice: 'Accompagnez d’une portion de riz et de légumes verts pour un repas complet.',
    },
  },
  cn_kung_pao_chicken: {
    en: {
      title: 'Home-Style Kung Pao Chicken',
      desc: 'Tender diced chicken glazed in savory-tangy Sichuan sauce with crisp cucumber and peanuts.',
      steps: [
        'Dice chicken and marinate 10 min with soy sauce, pepper, and a touch of oil; dice cucumber and carrot.',
        'Mix sauce: 1 tbsp soy sauce, 1 tbsp vinegar, pinch of sugar, and splash of water.',
        'Sear chicken until cooked, stir-fry garlic and veggies, return chicken with sauce to glaze, top with peanuts.',
      ],
      advice: 'Rich in protein; if cutting calories, limit peanuts to 15g and add a side of steamed greens.',
    },
    fr: {
      title: 'Poulet Kung Pao maison',
      desc: 'Dés de poulet tendres nappés d’une sauce aigre-douce avec concombre croquant et cacahuètes.',
      steps: [
        'Coupez le poulet en dés et marinez 10 min avec sauce soja et poivre ; coupez concombre et carotte.',
        'Mélangez sauce soja, vinaigre, une pointe de sucre et un peu d’eau.',
        'Saisissez le poulet, faites sauter ail et légumes, liez avec la sauce et ajoutez les cacahuètes.',
      ],
      advice: 'Très riche en protéines ; limitez les cacahuètes à 15g pour une version plus légère.',
    },
  },
  cn_pepper_potato: {
    en: {
      title: 'Crisp Shredded Potato & Green Pepper',
      desc: 'Crunchy, zesty Chinese wok classic packed with potassium.',
      steps: [
        'Julienne potatoes and rinse twice in cold water to remove excess starch; slice green pepper.',
        'Stir-fry garlic and potato shreds over high heat for ~90 seconds until crisp-tender.',
        'Splash vinegar around the wok rim, toss in green pepper and salt for 30s, and serve.',
      ],
      advice: '⚠️ Potatoes count toward carbs—halve your rice portion and pair with eggs or meat.',
    },
    fr: {
      title: 'Pommes de terre sautées au poivron vert',
      desc: 'Grand classique croquant et acidulé au wok.',
      steps: [
        'Taillez les pommes de terre en julienne et rincez deux fois à l’eau froide ; émincez le poivron.',
        'Faites sauter à feu vif avec l’ail environ 90 secondes.',
        'Ajoutez un trait de vinaigre, le poivron et du sel pendant 30 secondes.',
      ],
      advice: '⚠️ Plat riche en féculents : réduisez le riz de moitié et ajoutez une source de protéines.',
    },
  },
  cn_garlic_broccoli_shrimp: {
    en: {
      title: 'Garlic Broccoli & Shrimp Stir-Fry',
      desc: 'High-protein, low-fat powerhouse—crisp greens meet juicy shrimp.',
      steps: [
        'Blanch broccoli florets 1 min and drain; season shrimp with salt and pepper.',
        'Sauté half the minced garlic and sear shrimp until pink and curled.',
        'Toss in broccoli, remaining garlic, and 1 tbsp soy sauce for 30s.',
      ],
      advice: 'Ideal macro balance for fat loss or clean eating—just add your target staple portion.',
    },
    fr: {
      title: 'Brocolis sautés aux crevettes et à l’ail',
      desc: 'Plat léger et très protéiné, idéal pour un dîner équilibré.',
      steps: [
        'Blanchissez les brocolis 1 min et égouttez ; assaisonnez les crevettes.',
        'Saisissez les crevettes avec la moitié de l’ail haché.',
        'Ajoutez les brocolis, le reste d’ail et 1 c. à s. de sauce soja pendant 30 secondes.',
      ],
      advice: 'Excellent équilibre protéines/légumes ; complétez simplement avec votre ration de féculents.',
    },
  },
  cn_braised_beef_tomato: {
    en: {
      title: 'Tomato & Potato Braised Beef',
      desc: 'Rich, comforting slow-simmered beef stew with tangy tomato broth.',
      steps: [
        'Blanch cubed beef with ginger slices and rinse; chunk tomatoes and potatoes.',
        'Sauté ginger, onion, and 2/3 of tomatoes until saucy; brown beef with soy sauce.',
        'Cover with hot water, simmer 30 min, add potatoes and remaining tomatoes for 15 min.',
      ],
      advice: 'Since potatoes are included, keep extra rice to ~70% of your usual staple target.',
    },
    fr: {
      title: 'Bœuf mijoté aux tomates et pommes de terre',
      desc: 'Ragoût fondant et parfumé dans un bouillon riche en tomate.',
      steps: [
        'Blanchissez les cubes de bœuf avec du gingembre ; coupez tomates et pommes de terre.',
        'Faites revenir oignon et 2/3 des tomates, ajoutez le bœuf et la sauce soja.',
        'Couvrez d’eau, mijotez 30 min puis ajoutez pommes de terre et reste des tomates 15 min.',
      ],
      advice: 'Contient déjà des pommes de terre : modérez le riz en accompagnement.',
    },
  },
  cn_yuxiang_eggplant: {
    en: {
      title: 'Light Yu-Xiang Garlic Eggplant',
      desc: 'Steamed/pan-seared eggplant glazed in sweet-sour garlic sauce without deep-frying.',
      steps: [
        'Salt eggplant strips 5 min and squeeze out moisture (or steam 5 min) so they absorb minimal oil.',
        'Brown minced pork with garlic and ginger, then toss in eggplant.',
        'Pour in soy sauce, vinegar, and a splash of starch water; reduce over high heat.',
      ],
      advice: 'Moderate protein—add a boiled egg or tofu on the side if needed.',
    },
    fr: {
      title: 'Aubergines légères sauce Yu-Xiang',
      desc: 'Aubergines fondantes à l’ail et sauce aigre-douce sans friture.',
      steps: [
        'Salez les bâtonnets d’aubergine 5 min et pressez l’eau (ou cuisez 5 min vapeur).',
        'Faites revenir la viande hachée avec ail et gingembre, ajoutez les aubergines.',
        'Déglacez avec sauce soja et vinaigre et laissez réduire.',
      ],
      advice: 'Complétez avec un œuf ou du tofu si vous visez un apport protéique élevé.',
    },
  },
  cn_smashed_cucumber: {
    en: {
      title: 'Smashed Garlic Cucumber (Cold Dish)',
      desc: 'Refreshing 8-minute Chinese cold appetizer with zero stove heat.',
      steps: [
        'Lightly smash cucumber with a knife flat, cut into chunks, salt 5 min and drain liquid.',
        'Whisk minced garlic, soy sauce, vinegar, and sesame/cooking oil; pour over cucumber.',
        'Top with crushed peanuts and chill 10 min if desired.',
      ],
      advice: 'Ultra-low calorie veggie platter—pair with a protein main and carbs.',
    },
    fr: {
      title: 'Concombre écrasé à l’ail (Entrée froide)',
      desc: 'Salade chinoise ultra-fraîche prête en 8 minutes sans cuisson.',
      steps: [
        'Écrasez légèrement le concombre, coupez-le, salez 5 min et égouttez.',
        'Mélangez ail haché, sauce soja, vinaigre et huile ; nappez le concombre.',
        'Parsemez de cacahuètes concassées.',
      ],
      advice: 'Très léger : à associer avec un plat protéiné et des féculents.',
    },
  },
  cn_kou_shui_ji: {
    en: {
      title: 'Chilled Poached Chicken (Cold Platter)',
      desc: 'Silky poached chicken chilled in ice water and dressed in savory garlic-soy sauce.',
      steps: [
        'Simmer chicken with scallion & ginger for 12 min, rest 5 min, then plunge into ice water.',
        'Bed plate with shredded cucumber and shred chicken on top.',
        'Drizzle garlic, soy sauce, vinegar, and a spoon of broth; garnish with scallions and peanuts.',
      ],
      advice: 'High-protein cold main—pair with extra greens and your target staple portion.',
    },
    fr: {
      title: 'Poulet poché froid sauce soja-ail (Plat froid)',
      desc: 'Poulet juteux rafraîchi à l’eau glacée sur lit de concombre croquant.',
      steps: [
        'Pochez le poulet 12 min avec ciboule et gingembre, laissez reposer 5 min puis plongez dans l’eau glacée.',
        'Disposez sur des filaments de concombre et effilochez le poulet.',
        'Nappez de sauce soja, vinaigre, ail et cacahuètes.',
      ],
      advice: 'Plat froid très riche en protéines ; complétez avec des féculents et légumes.',
    },
  },
  cn_spinach_fungus_salad: {
    en: {
      title: 'Chilled Spinach & Wood Ear Salad (Cold Dish)',
      desc: 'Crisp, iron-rich cold Chinese vegetable salad.',
      steps: [
        'Boil soaked wood ear 2 min and blanch spinach 30s; rinse in cold water and squeeze dry.',
        'Toss with minced garlic, soy sauce, vinegar, and a drop of oil.',
      ],
      advice: 'Nearly zero-fat fiber booster—great alongside any meat or carb main.',
    },
    fr: {
      title: 'Salade froide d’épinards et champignons noirs',
      desc: 'Entrée froide riche en fibres et très peu calorique.',
      steps: [
        'Cuisez les champignons noirs 2 min et blanchissez les épinards 30s ; rafraîchissez et essorez.',
        'Assaisonnez d’ail, sauce soja, vinaigre et un filet d’huile.',
      ],
      advice: 'Idéal pour atteindre votre quota de légumes sans alourdir le repas.',
    },
  },
  fr_butter_salmon: {
    en: {
      title: 'French Butter-Basted Salmon & Asparagus',
      desc: 'Bistro classic: crispy-skinned salmon rich in Omega-3s with garlic butter & lemon.',
      steps: [
        'Pat salmon dry and season with salt and pepper; snap woody ends off asparagus.',
        'Sear skin-side down 3–4 min until crisp, then flip.',
        'Add butter, crushed garlic, and asparagus; baste salmon 2 min and finish with fresh lemon juice.',
      ],
      advice: 'Salmon provides healthy fats—pair with 2–3 slices of baguette instead of heavy sides.',
    },
    fr: {
      title: 'Pavé de saumon au beurre meunière et asperges',
      desc: 'Classique de bistrot : peau croustillante, beurre à l’ail et jus de citron frais.',
      steps: [
        'Séchez le saumon et assaisonnez ; parez les asperges.',
        'Saisissez côté peau 3–4 min jusqu’à ce qu’elle soit croustillante, puis retournez.',
        'Ajoutez beurre, ail écrasé et asperges ; arrosez 2 min puis pressez le citron.',
      ],
      advice: 'Riche en bons lipides ; accompagnez de quelques tranches de baguette.',
    },
  },
  fr_mushroom_soup: {
    en: {
      title: 'French Creamy Mushroom Soup',
      desc: 'Velvety bistro soup sautéed in butter with onions and milk/cream.',
      steps: [
        'Sauté diced onion in butter until translucent; brown sliced mushrooms until moisture evaporates.',
        'Add 150ml water and milk, simmer 6 min (blend smooth or leave rustic chunks).',
        'Stir in cream, salt, and black pepper off heat; serve with toasted baguette.',
      ],
      advice: 'Lower in protein—pair with a boiled egg or grilled chicken breast.',
    },
    fr: {
      title: 'Velouté de champignons à la française',
      desc: 'Soupe onctueuse mijotée au beurre, oignon et crème.',
      steps: [
        'Faites suer l’oignon au beurre puis dorez les champignons jusqu’à évaporation.',
        'Versez 150 ml d’eau et le lait, mijotez 6 min puis mixez selon vos goûts.',
        'Hors du feu, incorporez crème, sel et poivre ; servez avec de la baguette grillée.',
      ],
      advice: 'Complétez avec un œuf ou du poulet pour atteindre votre cible de protéines.',
    },
  },
  fr_salade_nicoise: {
    en: {
      title: 'Classic French Salade Niçoise (Cold Dish)',
      desc: 'Complete Southern French meal salad balancing protein, fresh veggies, and boiled potato.',
      steps: [
        'Hard-boil egg (8 min) and halve; boil diced potato until tender and cool.',
        'Layer lettuce and tomato chunks; top with drained tuna, potatoes, and egg.',
        'Whisk olive oil, lemon juice, salt, and pepper into a French vinaigrette and drizzle.',
      ],
      advice: 'Naturally balanced plate; add a small piece of whole-grain baguette if active.',
    },
    fr: {
      title: 'Salade Niçoise classique (Plat froid)',
      desc: 'Grande salade complète du Sud mêlant thon, œuf, légumes frais et pommes de terre.',
      steps: [
        'Cuisez l’œuf dur (8 min) et les dés de pomme de terre puis laissez refroidir.',
        'Disposez laitue, tomates, thon égoutté, pommes de terre et œuf.',
        'Émulsionnez huile d’olive, jus de citron, sel et poivre et arrosez.',
      ],
      advice: 'Assiette déjà très équilibrée ; ajoutez un petit morceau de baguette si besoin.',
    },
  },
  fr_french_toast: {
    en: {
      title: 'Classic French Toast with Berries',
      desc: 'Golden butter-seared brioche/toast soaked in egg-milk custard.',
      steps: [
        'Whisk egg and milk; soak toast slices on both sides for ~1 min.',
        'Pan-fry in melted butter over medium-low heat 2–3 min per side until golden.',
        'Top with blueberries or sliced banana and enjoy.',
      ],
      advice: 'Great breakfast; remember to load up on leafy greens at lunch.',
    },
    fr: {
      title: 'Pain perdu classique aux fruits frais',
      desc: 'Tranches dorées au beurre après un bain d’œuf et de lait.',
      steps: [
        'Battez l’œuf et le lait ; imbibez les tranches 1 min de chaque côté.',
        'Dorez à la poêle dans le beurre 2–3 min par face.',
        'Servez avec myrtilles ou rondelles de banane.',
      ],
      advice: 'Idéal le matin ; privilégiez les légumes verts au déjeuner.',
    },
  },
  us_cheeseburger: {
    en: {
      title: 'Classic American Cheeseburger',
      desc: 'Juicy seared beef patty with melted cheddar, crisp lettuce, and tomato—half the grease of takeout.',
      steps: [
        'Form ground beef into a patty slightly wider than the bun; season with salt and pepper.',
        'Toast bun halves in a dry pan; sear patty 2.5 min per side, melting cheese on top after flipping.',
        'Stack lettuce, cheesy patty, tomato, onion, and ketchup inside the bun.',
      ],
      advice: 'Bun covers your carb quota—skip fries and pair with cucumber sticks or salad.',
    },
    fr: {
      title: 'Cheeseburger américain classique',
      desc: 'Steak haché juteux, cheddar fondant et crudités — bien plus léger qu’en fast-food.',
      steps: [
        'Façonnez un steak un peu plus large que le pain ; salez et poivrez.',
        'Toastez le pain à sec ; saisissez la viande 2 min 30 par face et faites fondre le fromage.',
        'Montez avec salade, steak, tomate, oignon et ketchup.',
      ],
      advice: 'Le pain couvre vos féculents : accompagnez d’une salade verte plutôt que de frites.',
    },
  },
  us_caesar_salad: {
    en: {
      title: 'American Grilled Chicken Caesar Salad (Cold)',
      desc: 'Tender seared chicken breast over crisp romaine with Parmesan & croutons.',
      steps: [
        'Pan-sear seasoned chicken breast until cooked and slice; toast bread cubes until crisp.',
        'Whisk yogurt/mayo, lemon juice, minced garlic, and black pepper into a light Caesar dressing.',
        'Toss lettuce with dressing and top with chicken, croutons, and shredded cheese.',
      ],
      advice: 'Swap half the mayo for Greek yogurt to cut ~100 kcal of fat effortlessly.',
    },
    fr: {
      title: 'Salade César au poulet grillé (Plat froid)',
      desc: 'Blanc de poulet rôti sur laitue romaine croquante, croûtons et fromage.',
      steps: [
        'Faites dorer le blanc de poulet et émincez-le ; toastez des dés de pain.',
        'Mélangez yaourt ou mayonnaise, jus de citron, ail et poivre.',
        'Mélangez la salade avec la sauce et garnissez de poulet, croûtons et fromage.',
      ],
      advice: 'Remplacez la moitié de la mayonnaise par du yaourt grec pour alléger la sauce.',
    },
  },
  us_crispy_chicken_sandwich: {
    en: {
      title: 'Crispy Pan-Seared Chicken Sandwich',
      desc: 'Golden crispy chicken thigh sandwich without deep frying.',
      steps: [
        'Season boneless chicken thigh; sear skin-side down over medium-low heat without oil until golden and cooked.',
        'Toast bread, spread thin mayo, and layer lettuce, tomato, and chicken.',
      ],
      advice: 'Add a fresh cucumber or extra tomato on the side to meet your veggie goal.',
    },
    fr: {
      title: 'Sandwich américain au poulet croustillant',
      desc: 'Cuisse de poulet dorée à la poêle sans friture.',
      steps: [
        'Saisissez la cuisse côté peau à feu moyen-doux sans ajout d’huile jusqu’à ce qu’elle soit dorée.',
        'Toastez le pain, tartinez d’un voile de mayonnaise et garnissez de salade, tomate et poulet.',
      ],
      advice: 'Ajoutez quelques crudités à côté pour compléter votre apport en légumes.',
    },
  },
  us_bacon_potato_wedges: {
    en: {
      title: 'Loaded Cheese & Bacon Potato Wedges',
      desc: 'Oven or air-fryer crispy wedges topped with smoky bacon and melted mozzarella.',
      steps: [
        'Cut potatoes into wedges, toss with olive oil, salt, and pepper; roast at 200°C for 20 min.',
        'Crisp chopped bacon in a pan, sprinkle over wedges with cheese, and melt 3 min.',
      ],
      advice: 'Counts as both fat and carbs—serve alongside a generous green salad.',
    },
    fr: {
      title: 'Potatoes au four bacon et fromage fondant',
      desc: 'Quartiers rôtis sans friture garnis de bacon grillé et fromage gratiné.',
      steps: [
        'Coupez les pommes de terre en quartiers, mélangez avec huile, sel et poivre et rôtissez 20 min à 200°C.',
        'Faites dorer le bacon, parsemez avec le fromage et passez 3 min au four.',
      ],
      advice: 'Plat gourmand : accompagnez d’une grande salade verte.',
    },
  },
  us_bacon_egg_toast: {
    en: {
      title: 'American Diner Bacon & Sunny Egg Toast',
      desc: '10-minute classic breakfast with protein and toasted carbs.',
      steps: [
        'Crisp bacon in a skillet, then fry sunny-side eggs and toast bread in the same pan.',
        'Season with black pepper and serve with halved seared tomatoes.',
      ],
      advice: 'Pair with a glass of milk or a fresh apple for a complete breakfast.',
    },
    fr: {
      title: 'Toast américain bacon et œuf au plat',
      desc: 'Petit-déjeuner express en 10 minutes.',
      steps: [
        'Grillez le bacon à la poêle, puis cuisez l’œuf au plat et dorez le pain dans la même poêle.',
        'Poivrez et servez avec des tomates poêlées.',
      ],
      advice: 'Complétez avec un verre de lait ou une pomme fraîche.',
    },
  },
  it_bolognese: {
    en: {
      title: 'Classic Italian Beef Bolognese Pasta',
      desc: 'Rich tomato-beef ragù coating al dente spaghetti.',
      steps: [
        'Boil pasta ~9 min in salted water (reserve half a cup pasta water); dice tomatoes and onion.',
        'Sauté onion and garlic, brown ground beef, then simmer with tomatoes, ketchup, and pasta water 6 min.',
        'Toss pasta into the sauce and finish with black pepper and cheese.',
      ],
      advice: '85g dry pasta cooks to ~200g; adjust dry weight (60–90g) to match your carb target.',
    },
    fr: {
      title: 'Spaghettis bolognaise classiques',
      desc: 'Sauce tomate riche au bœuf haché nappant des pâtes al dente.',
      steps: [
        'Cuisez les pâtes 9 min en gardant un peu d’eau de cuisson ; coupez tomates et oignon.',
        'Faites revenir oignon et ail, saisissez le bœuf puis mijotez 6 min avec tomates et ketchup.',
        'Mélangez les pâtes à la sauce avec poivre et fromage râpé.',
      ],
      advice: '85g de pâtes sèches donnent ~200g cuites : ajustez selon votre objectif de féculents.',
    },
  },
  it_carbonara: {
    en: {
      title: 'Traditional Pasta Carbonara',
      desc: 'Creamy emulsified egg-and-cheese sauce—no heavy cream needed.',
      steps: [
        'Boil pasta al dente; whisk egg, grated cheese, and generous black pepper in a bowl.',
        'Crisp bacon strips and turn off heat; add hot pasta + 2 tbsp pasta water and toss 10s.',
        'Off heat, stir in egg-cheese mixture vigorously so residual heat creates a silky sauce.',
      ],
      advice: 'Rich in carbs and fat with no veggies—definitely pair with a crisp side salad.',
    },
    fr: {
      title: 'Pâtes à la carbonara traditionnelles',
      desc: 'Sauce soyeuse émulsionnée aux œufs et au fromage, sans crème fraîche.',
      steps: [
        'Cuisez les pâtes al dente ; battez œuf, fromage râpé et beaucoup de poivre.',
        'Dorez les lardons, coupez le feu, ajoutez les pâtes chaudes et 2 c. à s. d’eau de cuisson.',
        'Hors du feu, incorporez le mélange œuf-fromage en remuant vivement.',
      ],
      advice: 'Sans légumes : servez impérativement avec une salade verte.',
    },
  },
  it_bruschetta: {
    en: {
      title: 'Italian Garlic Tomato Bruschetta (Cold)',
      desc: 'Light Mediterranean cold starter on crisp garlic-rubbed baguette.',
      steps: [
        'Toast baguette slices and rub warm surface lightly with a peeled raw garlic clove.',
        'Dice tomatoes, toss with olive oil, salt, and pepper, and spoon on top.',
      ],
      advice: 'Pair with boiled eggs or canned tuna when eaten as a main meal.',
    },
    fr: {
      title: 'Bruschetta italienne tomate-ail (Entrée froide)',
      desc: 'Tranches de baguette grillées frottées à l’ail et garnies de dés de tomate.',
      steps: [
        'Toastez les tranches de baguette et frottez-les avec une gousse d’ail crue.',
        'Mélangez les tomates en dés avec huile d’olive, sel et poivre et garnissez.',
      ],
      advice: 'Ajoutez des œufs durs ou du thon pour en faire un repas complet.',
    },
  },
  jp_teriyaki_chicken: {
    en: {
      title: 'Japanese Teriyaki Chicken Bowl',
      desc: 'Glossy sweet-savory glazed chicken thigh served with broccoli and steamed rice.',
      steps: [
        'Pan-sear chicken thigh skin-side down until crisp, flip and cook 3 min.',
        'Pour in teriyaki sauce (or soy sauce + sugar + ginger) and 2 tbsp water; reduce until glossy.',
        'Slice chicken over hot rice with steamed broccoli on the side.',
      ],
      advice: 'All-in-one balanced bowl; remove skin for a leaner version.',
    },
    fr: {
      title: 'Bol japonais poulet Teriyaki',
      desc: 'Cuisse de poulet laquée au teriyaki sur riz chaud et brocolis.',
      steps: [
        'Saisissez le poulet côté peau jusqu’à coloration dorée, retournez et cuisez 3 min.',
        'Versez la sauce teriyaki et 2 c. à s. d’eau ; laissez réduire en glaçage.',
        'Tranchez sur le riz chaud avec les brocolis vapeur.',
      ],
      advice: 'Bol complet équilibré ; retirez la peau pour une version plus légère.',
    },
  },
  kr_bibimbap: {
    en: {
      title: 'Korean Kimchi Beef Bibimbap',
      desc: 'Colorful rice bowl packed with sautéed beef, kimchi, spinach, carrots, and fried egg.',
      steps: [
        'Blanch spinach and squeeze dry; sauté carrot shreds; stir-fry beef with soy sauce.',
        'Arrange beef, kimchi, veggies, and a fried egg over warm rice and mix well.',
      ],
      advice: 'Naturally veggie-dense; go easy on extra salt since kimchi is already seasoned.',
    },
    fr: {
      title: 'Bibimbap coréen au bœuf et kimchi',
      desc: 'Bol complet coloré avec bœuf sauté, kimchi, légumes et œuf au plat.',
      steps: [
        'Blanchissez les épinards ; faites sauter les carottes puis le bœuf à la sauce soja.',
        'Disposez sur le riz chaud avec le kimchi et un œuf au plat, puis mélangez.',
      ],
      advice: 'Très riche en légumes ; inutile de trop saler grâce au kimchi.',
    },
  },
  jp_avocado_tofu_salad: {
    en: {
      title: 'Japanese Avocado & Chilled Tofu Salad (Cold)',
      desc: 'Silky chilled tofu meets creamy avocado with soy sauce and a touch of lemon.',
      steps: [
        'Cube chilled silken tofu, arrange sliced avocado and diced tomato on top.',
        'Drizzle with soy sauce and a few drops of lemon juice.',
      ],
      advice: 'Great plant-protein cold dinner—add a small bowl of rice if needed.',
    },
    fr: {
      title: 'Salade japonaise avocat et tofu frais (Plat froid)',
      desc: 'Tofu soyeux glacé, avocat fondant et filet de sauce soja citronnée.',
      steps: [
        'Coupez le tofu frais en dés, ajoutez l’avocat tranché et des dés de tomate.',
        'Arrosez de sauce soja et de quelques gouttes de citron.',
      ],
      advice: 'Dîner froid léger et riche en protéines végétales.',
    },
  },
  sea_thai_shrimp_salad: {
    en: {
      title: 'Thai Zesty Lime & Shrimp Salad (Cold)',
      desc: 'Bright, tangy low-calorie cold salad with plump shrimp and crisp cucumber.',
      steps: [
        'Boil shrimp 2 min and chill in cold water; slice cucumber, tomato, and thin onion.',
        'Toss everything with fresh lime/lemon juice, soy sauce, minced garlic, and pinch of sugar.',
      ],
      advice: 'High-protein, ultra-light cold dish—pair with rice or baguette for energy.',
    },
    fr: {
      title: 'Salade thaïe crevettes et citron vert (Plat froid)',
      desc: 'Salade fraîche et acidulée très faible en calories.',
      steps: [
        'Pochez les crevettes 2 min et rafraîchissez ; tranchez concombre, tomate et oignon.',
        'Mélangez avec jus de citron, sauce soja, ail haché et une pincée de sucre.',
      ],
      advice: 'Très légère : complétez avec du riz ou du pain si besoin.',
    },
  },
  sea_curry_chicken: {
    en: {
      title: 'Comforting Potato & Carrot Chicken Curry',
      desc: 'One-pot creamy curry with tender chicken, potatoes, and carrots.',
      steps: [
        'Sauté onion and diced chicken; add potato and carrot chunks, cover with water, simmer 12 min.',
        'Stir in curry blocks over low heat until thick and glossy; serve with rice.',
      ],
      advice: 'Contains both curry starch and potatoes—serve with ~70% of your usual rice portion.',
    },
    fr: {
      title: 'Curry doux au poulet, pommes de terre et carottes',
      desc: 'Mijoté réconfortant en une seule casserole.',
      steps: [
        'Faites revenir oignon et poulet ; ajoutez pommes de terre et carottes, couvrez d’eau et mijotez 12 min.',
        'Incorporez les blocs de curry à feu doux jusqu’à épaississement.',
      ],
      advice: 'Contient déjà des pommes de terre : réduisez légèrement la portion de riz.',
    },
  },
  healthy_oat_yogurt_bowl: {
    en: {
      title: 'Fresh Fruit, Yogurt & Oat Bowl (Cold)',
      desc: '5-minute no-cook breakfast with probiotics, slow-release oats, and berries.',
      steps: [
        'Mix yogurt and rolled oats in a bowl (or chill overnight for softer texture).',
        'Top with sliced banana, blueberries, or diced apple.',
      ],
      advice: 'Covers carbs, dairy protein, and fruit—add 1 boiled egg for extra protein.',
    },
    fr: {
      title: 'Bol yaourt, flocons d’avoine et fruits frais (Froid)',
      desc: 'Petit-déjeuner sans cuisson prêt en 5 minutes.',
      steps: [
        'Mélangez yaourt et flocons d’avoine dans un bol.',
        'Garnissez de banane, myrtilles ou dés de pomme.',
      ],
      advice: 'Couvre féculents, laitage et fruits ; ajoutez un œuf dur pour plus de protéines.',
    },
  },
  home_garlic_broccoli: {
    en: {
      title: 'Simple Garlic Stir-Fried Broccoli',
      desc: 'Foolproof 8-minute everyday veggie side to easily hit your 200g vegetable target.',
      steps: [
        'Cut broccoli into florets and blanch 1 min in salted boiling water; drain well.',
        'Sauté minced garlic in light oil, toss in broccoli on high heat for 30s, season with salt.',
      ],
      advice: 'Pure low-calorie green vegetable side that covers most of your meal veg quota.',
    },
    fr: {
      title: 'Brocolis sautés à l’ail maison',
      desc: 'Accompagnement végétal simple prêt en 8 minutes.',
      steps: [
        'Blanchissez les bouquets de brocoli 1 min à l’eau bouillante salée puis égouttez.',
        'Faites revenir l’ail haché, ajoutez les brocolis 30s à feu vif et salez.',
      ],
      advice: 'Parfait pour atteindre facilement votre portion quotidienne de légumes.',
    },
  },
  home_garlic_spinach: {
    en: {
      title: 'Sautéed Garlic Spinach',
      desc: 'Everyday home-style leafy greens rich in folate and iron.',
      steps: [
        'Wash and chop spinach (optionally blanch 15s to reduce oxalates).',
        'Sauté garlic in a touch of oil, toss spinach on high heat for 30s with a pinch of salt.',
      ],
      advice: 'Pair with any meat dish and rice for a quick balanced plate.',
    },
    fr: {
      title: 'Épinards sautés à l’ail',
      desc: 'Légumes verts du quotidien riches en fer et folates.',
      steps: [
        'Lavez et coupez les épinards (blanchissez 15s si souhaité).',
        'Faites revenir l’ail, ajoutez les épinards 30s à feu vif et salez.',
      ],
      advice: 'À associer avec une viande et du riz pour un repas équilibré.',
    },
  },
  home_carrot_egg: {
    en: {
      title: 'Home-Style Carrot & Egg Stir-Fry',
      desc: 'Two long-lasting fridge staples turned into a sweet, comforting everyday dish.',
      steps: [
        'Julienne carrots; scramble beaten eggs in a skillet and set aside.',
        'Stir-fry carrots 2 min until tender, return eggs with salt and scallions, toss and serve.',
      ],
      advice: 'Combines egg protein and veggies—just add a bowl of steamed rice.',
    },
    fr: {
      title: 'Carottes sautées aux œufs maison',
      desc: 'Recette simple avec deux ingrédients basiques qui se gardent longtemps.',
      steps: [
        'Râpez ou taillez les carottes en julienne ; brouillez les œufs et réservez.',
        'Faites revenir les carottes 2 min, remettez les œufs avec sel et ciboule.',
      ],
      advice: 'Apporte protéines et légumes ; ajoutez simplement un bol de riz.',
    },
  },
  home_pork_pepper: {
    en: {
      title: 'Stir-Fried Pork Strips & Bell Pepper',
      desc: 'Everyday Chinese home favorite—tender pork paired with crisp green pepper.',
      steps: [
        'Slice pork into thin strips and marinate 5 min with soy sauce; slice bell pepper.',
        'Stir-fry pork until browned and set aside; sear peppers briefly, return pork with 1 tbsp soy sauce.',
      ],
      advice: 'Well-balanced meat and veggie dish; pair with rice and extra leafy greens.',
    },
    fr: {
      title: 'Lamelles de porc sautées au poivron',
      desc: 'Plat familial quotidien : porc tendre et poivron croquant.',
      steps: [
        'Émincez le porc et marinez 5 min avec sauce soja ; coupez le poivron.',
        'Saisissez le porc, réservez, faites sauter le poivron puis réunissez avec 1 c. à s. de soja.',
      ],
      advice: 'Accompagnez de riz et de légumes verts.',
    },
  },
  home_onion_beef: {
    en: {
      title: 'Quick Onion & Beef Stir-Fry',
      desc: 'Juicy seared beef with sweet caramelized onions—high-protein everyday staple.',
      steps: [
        'Slice beef thinly against the grain; marinate 8 min with soy sauce, black pepper, and oil.',
        'Sear beef over high heat until just browned, sauté sliced onion until sweet, toss together 20s.',
      ],
      advice: 'Strong protein boost; pair with grains and a crisp vegetable side.',
    },
    fr: {
      title: 'Bœuf sauté aux oignons rapide',
      desc: 'Bœuf tendre et oignons fondants, riche en protéines et en fer.',
      steps: [
        'Tranchez le bœuf finement et marinez 8 min avec sauce soja et poivre.',
        'Saisissez le bœuf, faites revenir les oignons et mélangez 20s à feu vif.',
      ],
      advice: 'Servez avec du riz ou des pâtes et une salade verte.',
    },
  },
  home_scallion_tofu: {
    en: {
      title: 'Pan-Seared Scallion Tofu',
      desc: 'Golden crispy outside, tender inside—budget-friendly plant protein.',
      steps: [
        'Slice firm tofu 1 cm thick and pat dry; pan-sear both sides in light oil until golden.',
        'Pour in soy sauce and 2 tbsp water to glaze, top generously with chopped scallions.',
      ],
      advice: 'Solid plant protein—add a plate of stir-fried veggies to round out the meal.',
    },
    fr: {
      title: 'Tofu poêlé doré à la ciboule',
      desc: 'Protéine végétale économique, dorée à l’extérieur et fondante à cœur.',
      steps: [
        'Tranchez le tofu ferme et séchez-le ; dorez des deux côtés à la poêle.',
        'Déglacez avec sauce soja et 2 c. à s. d’eau, parsemez de ciboule.',
      ],
      advice: 'Complétez avec une poêlée de légumes.',
    },
  },
  home_egg_fried_rice: {
    en: {
      title: 'Light Home-Style Veggie Egg Fried Rice',
      desc: 'Turn leftover frozen rice and diced fridge veggies into a 10-minute complete bowl.',
      steps: [
        'Dice carrot and cucumber; scramble eggs in light oil and set aside, then sauté carrot.',
        'Add cooked rice, break up clumps, toss with eggs, cucumber, 1 tbsp soy sauce, and scallions.',
      ],
      advice: 'Adjust the rice weight to match your exact meal carb target.',
    },
    fr: {
      title: 'Riz sauté léger aux œufs et légumes',
      desc: 'Idéal pour utiliser un reste de riz congelé et des légumes du frigo en 10 min.',
      steps: [
        'Coupez carotte et concombre en dés ; brouillez les œufs puis faites revenir la carotte.',
        'Ajoutez le riz cuit, les œufs, le concombre, la sauce soja et la ciboule.',
      ],
      advice: 'Ajustez la quantité de riz selon votre objectif de féculents.',
    },
  },
  home_steamed_egg: {
    en: {
      title: 'Silky Chinese Steamed Egg Custard',
      desc: 'Zero-oil, ultra-tender egg protein dish ready in 12 minutes.',
      steps: [
        'Whisk 2 eggs with 1.5x volume of warm water, skim bubbles, and cover loosely.',
        'Steam over simmering water 8–10 min; drizzle with soy sauce and scallions.',
      ],
      advice: 'Gentle low-fat protein—pair with sautéed veggies and rice.',
    },
    fr: {
      title: 'Flan salé aux œufs vapeur (sans huile)',
      desc: 'Texture soyeuse, riche en protéines et très digeste.',
      steps: [
        'Battez 2 œufs avec 1,5 fois leur volume d’eau tiède et couvrez.',
        'Cuisez à la vapeur 8–10 min puis arrosez d’un filet de sauce soja.',
      ],
      advice: 'Accompagnez de légumes sautés et de riz.',
    },
  },
  home_tomato_tofu_soup: {
    en: {
      title: 'Tomato, Tofu & Egg Drop Soup',
      desc: 'Warming 12-minute home-style soup delivering protein and veggies in one bowl.',
      steps: [
        'Sauté diced tomatoes until saucy, add 2 cups water and cubed soft tofu, simmer 4 min.',
        'Swirl in beaten egg gently, season with salt, white pepper, and scallions.',
      ],
      advice: 'Filling and low-calorie—great with a slice of toast or small rice bowl.',
    },
    fr: {
      title: 'Soupe maison tomates, tofu et œuf',
      desc: 'Soupe légère et réconfortante prête en 12 minutes.',
      steps: [
        'Faites revenir les tomates, ajoutez 500 ml d’eau et le tofu en dés, mijotez 4 min.',
        'Versez l’œuf battu en filet, salez, poivrez et parsemez de ciboule.',
      ],
      advice: 'Idéale le soir avec une tranche de pain ou un petit bol de riz.',
    },
  },
  home_cucumber_tomato_salad: {
    en: {
      title: '5-Minute Cucumber & Tomato Cold Salad',
      desc: 'Zero-effort cold veggie platter to quickly hit your daily vegetable quota.',
      steps: [
        'Slice cucumber and wedge ripe tomatoes into a bowl.',
        'Toss with a pinch of salt, rice vinegar, and a few drops of olive oil.',
      ],
      advice: 'Delivers 260g fresh veggies effortlessly alongside any protein and carbs.',
    },
    fr: {
      title: 'Salade express concombre et tomates (Froid)',
      desc: 'Prête en 5 minutes pour atteindre facilement votre quota de légumes.',
      steps: [
        'Coupez concombre et tomates dans un saladier.',
        'Assaisonnez de sel, vinaigre et d’un filet d’huile d’olive.',
      ],
      advice: 'Apporte 260g de légumes frais sans cuisson.',
    },
  },
  home_cold_tofu: {
    en: {
      title: 'Chilled Scallion & Soy Silken Tofu (Cold)',
      desc: 'No-cook 5-minute high-protein cold dish.',
      steps: [
        'Drain and slice chilled silken tofu onto a plate.',
        'Top with chopped scallions, soy sauce, and a splash of vinegar.',
      ],
      advice: 'Refreshing plant-protein dish for busy days or warm weather.',
    },
    fr: {
      title: 'Tofu soyeux frais à la ciboule (Froid)',
      desc: 'Entrée protéinée sans cuisson prête en 5 minutes.',
      steps: [
        'Égouttez et tranchez le tofu soyeux bien frais.',
        'Garnissez de ciboule, sauce soja et un trait de vinaigre.',
      ],
      advice: 'Parfait pour un repas rapide riche en protéines végétales.',
    },
  },
  home_poached_chicken_plate: {
    en: {
      title: 'Poached Chicken Breast with Broccoli & Carrots',
      desc: 'Clean meal-prep classic with exact, easy-to-weigh meat and vegetable portions.',
      steps: [
        'Season sliced chicken breast with salt & pepper; poach in simmering water 3 min.',
        'Blanch broccoli and sliced carrots 2 min in the same pot; drizzle with soy sauce.',
      ],
      advice: 'Clean protein + veggies—just add rice, toast, or potatoes plus fruit.',
    },
    fr: {
      title: 'Poulet poché avec brocolis et carottes',
      desc: 'Classique diététique ultra-simple pour maîtriser vos grammages.',
      steps: [
        'Pochez les lamelles de poulet 3 min dans l’eau frémissante.',
        'Blanchissez brocolis et carottes 2 min, égouttez et assaisonnez.',
      ],
      advice: 'Ajoutez simplement une portion de féculents et un fruit.',
    },
  },
  home_breakfast_egg_toast_apple: {
    en: {
      title: 'Eggs, Toast & Fresh Apple Breakfast',
      desc: '8-minute balanced breakfast covering protein, staple carbs, and daily fruit.',
      steps: [
        'Fry or scramble 2 eggs in light oil and toast 2 slices of bread.',
        'Slice a crisp apple and serve with a glass of milk if desired.',
      ],
      advice: 'Covers over 60% of your daily fruit goal right at breakfast!',
    },
    fr: {
      title: 'Petit-déjeuner œufs, pain grillé et pomme fraîche',
      desc: 'Prêt en 8 min pour couvrir protéines, féculents et fruit du matin.',
      steps: [
        'Cuisez 2 œufs à la poêle et toastez 2 tranches de pain.',
        'Coupez une pomme fraîche et servez avec un verre de lait.',
      ],
      advice: 'Couvre déjà plus de la moitié de votre objectif journalier en fruits.',
    },
  },
  home_banana_milk_oats: {
    en: {
      title: 'Warm Banana & Milk Oatmeal',
      desc: '6-minute comforting breakfast naturally sweetened with ripe banana.',
      steps: [
        'Simmer rolled oats and milk in a small pot (or microwave) 3–4 min until creamy.',
        'Top with sliced banana (or mash half in for natural sweetness).',
      ],
      advice: 'Covers carbs and fruit; add 1 boiled egg if you want higher breakfast protein.',
    },
    fr: {
      title: 'Porridge chaud lait, avoine et banane',
      desc: 'Prêt en 6 minutes, naturellement sucré par la banane.',
      steps: [
        'Faites chauffer flocons d’avoine et lait 3–4 min jusqu’à texture crémeuse.',
        'Ajoutez la banane en rondelles.',
      ],
      advice: 'Ajoutez un œuf dur si vous souhaitez plus de protéines le matin.',
    },
  },
  home_veggie_omelette: {
    en: {
      title: 'Simple French Veggie Omelette',
      desc: 'Classic home omelette that turns leftover mushrooms and spinach into a 10-minute meal.',
      steps: [
        'Sauté sliced mushrooms and spinach in melted butter with a pinch of salt.',
        'Pour in beaten eggs over low heat, top with veggies and optional cheese, and fold.',
      ],
      advice: 'Serve with 1–2 slices of baguette or toast for a balanced meal.',
    },
    fr: {
      title: 'Omelette rapide aux champignons et épinards',
      desc: 'Omelette maison prête en 10 min pour utiliser vos légumes.',
      steps: [
        'Faites revenir champignons et épinards dans le beurre.',
        'Versez les œufs battus, garnissez avec les légumes et un peu de fromage, puis pliez.',
      ],
      advice: 'Servez avec 1–2 tranches de baguette.',
    },
  },
  home_sheetpan_chicken_potato: {
    en: {
      title: 'One-Pan Roast Chicken, Potato & Carrots',
      desc: 'Chop, toss with oil, and roast—zero-fuss sheet-pan dinner with meat, veggies, and carbs.',
      steps: [
        'Cube chicken breast, potato, and carrots; toss with olive oil, salt, and black pepper.',
        'Roast in oven or air-fryer at 195°C for 18–20 min, tossing halfway.',
      ],
      advice: 'Complete protein + carb + root veggie tray; add fresh greens or fruit.',
    },
    fr: {
      title: 'Poulet rôti au four, pommes de terre et carottes',
      desc: 'Tout en un seul plat au four ou air-fryer sans surveillance.',
      steps: [
        'Coupez poulet, pommes de terre et carottes en dés ; mélangez avec huile d’olive, sel et poivre.',
        'Enfournez 18–20 min à 195°C en remuant à mi-cuisson.',
      ],
      advice: 'Plat complet ; ajoutez simplement une salade verte ou un fruit.',
    },
  },
  home_fruit_yogurt_cup: {
    en: {
      title: 'Apple, Orange & Yogurt Fresh Cup (Cold)',
      desc: '5-minute refreshing fruit & dairy cup built to hit your daily fruit target.',
      steps: [
        'Dice apple and peel/segment orange into a bowl or cup.',
        'Top with plain or Greek yogurt and enjoy.',
      ],
      advice: 'Single serving fulfills over half of an adult’s daily fruit recommendation.',
    },
    fr: {
      title: 'Coupe fraîcheur yaourt, pomme et orange (Froid)',
      desc: 'Idéal pour atteindre facilement votre apport quotidien en fruits.',
      steps: [
        'Coupez la pomme en dés et l’orange en morceaux.',
        'Ajoutez le yaourt nature et dégustez.',
      ],
      advice: 'Couvre plus de la moitié des besoins quotidiens en fruits.',
    },
  },
  home_tuna_cucumber_sandwich: {
    en: {
      title: 'Quick Tuna & Cucumber Sandwich (Cold)',
      desc: 'No-cook 7-minute cold sandwich with solid lean protein and crisp veggies.',
      steps: [
        'Drain canned tuna and mix with 1 tsp mayo/yogurt and black pepper.',
        'Layer lettuce, cucumber slices, and tuna between whole-wheat toast; halve and serve.',
      ],
      advice: 'Add a fresh tomato or apple on the side for a complete lunch.',
    },
    fr: {
      title: 'Sandwich express thon et concombre (Froid)',
      desc: 'Sans cuisson, prêt en 7 min, riche en protéines maigres.',
      steps: [
        'Égouttez le thon et mélangez avec 1 c. à c. de mayonnaise ou yaourt et poivre.',
        'Garnissez le pain de salade, rondelles de concombre et thon.',
      ],
      advice: 'Accompagnez d’une tomate ou d’une pomme.',
    },
  },
};
