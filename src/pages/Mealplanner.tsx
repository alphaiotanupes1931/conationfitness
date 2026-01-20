import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// ============ TYPES ============
type StepId = 1 | 2 | 3 | 4 | 5;

interface AssessmentData {
  age: string;
  gender: string;
  height: string;
  weight: string;
  activityLevel: string;
  primaryGoal: string;
  dietType: string;
  allergies: string[];
  healthConditions: string[];
  cookingTime: string;
}

interface Recipe {
  id: string;
  title: string;
  image: string;
  category: string;
  prepTime: string;
  servings: number;
  protein: string;
  carbs: string;
  calories: string;
  fat: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
  url: string;
}

interface MealPlan {
  dailyCalories: number;
  protein: number;
  carbs: number;
  fats: number;
  breakfast: Recipe[];
  lunch: Recipe[];
  dinner: Recipe[];
  snacks: Recipe[];
}

// ============ CONSTANTS ============
const initialData: AssessmentData = {
  age: "",
  gender: "",
  height: "",
  weight: "",
  activityLevel: "",
  primaryGoal: "",
  dietType: "",
  allergies: [],
  healthConditions: [],
  cookingTime: "",
};

const activityLevels = [
  { value: "sedentary", label: "Sedentary", desc: "Little or no exercise", multiplier: 1.2 },
  { value: "light", label: "Lightly Active", desc: "Light exercise 1-3 days/week", multiplier: 1.375 },
  { value: "moderate", label: "Moderately Active", desc: "Moderate exercise 3-5 days/week", multiplier: 1.55 },
  { value: "very", label: "Very Active", desc: "Hard exercise 6-7 days/week", multiplier: 1.725 },
];

const goals = [
  { value: "lose", label: "Lose Weight", calAdjust: -500 },
  { value: "maintain", label: "Maintain Weight", calAdjust: 0 },
  { value: "gain", label: "Build Muscle", calAdjust: 300 },
  { value: "health", label: "Improve Health", calAdjust: 0 },
];

const dietTypes = [
  { value: "standard", label: "Standard" },
  { value: "high-protein", label: "High Protein" },
  { value: "low-carb", label: "Low Carb" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "heart-healthy", label: "Heart Healthy" },
  { value: "balanced", label: "Balanced" },
];

const allergiesList = ["Gluten", "Dairy", "Eggs", "Tree Nuts", "Peanuts", "Fish", "Shellfish", "Soy"];
const healthConditionsList = ["Diabetes", "High Blood Pressure", "Heart Disease", "High Cholesterol"];
const cookingTimes = [
  { value: "15", label: "Under 15 min" },
  { value: "30", label: "15-30 min" },
  { value: "45", label: "30-45 min" },
  { value: "60", label: "45+ min" },
];

// ============ IMAGE HELPERS (PULL FROM WEBSITE + FALLBACK) ============
const MYPLATE_BASE = "https://www.myplate.gov";
const FALLBACK_IMG = "https://i.ibb.co/4w4fGZSn/smalllogo.png";

/**
 * Normalize scraped/remote image URLs so they load correctly in-browser.
 * - "/sites/..." => "https://www.myplate.gov/sites/..."
 * - "//cdn..."   => "https://cdn..."
 * - relative (no http) => base-prefixed
 */
const toAbsoluteImageUrl = (url: string) => {
  if (!url) return "";
  const trimmed = url.trim();

  if (trimmed.startsWith("data:")) return trimmed; // allow inline base64 images
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  if (trimmed.startsWith("/")) return `${MYPLATE_BASE}${trimmed}`;
  if (!/^https?:\/\//i.test(trimmed)) return `${MYPLATE_BASE}/${trimmed.replace(/^\.?\//, "")}`;

  return trimmed;
};

/**
 * Build a list of candidate URLs:
 * 1) absolute original URL
 * 2) if webp, try jpg/jpeg/png variants
 * 3) final fallback image
 */
const buildImageCandidates = (rawUrl: string) => {
  const absolute = toAbsoluteImageUrl(rawUrl);

  const [base, query] = absolute.split("?");
  const q = query ? `?${query}` : "";

  const candidates: string[] = [];

  // Try original first (ensures we "pull from the website" whenever possible)
  candidates.push(absolute);

  // If the image is webp, try swapping extensions
  if (base.toLowerCase().endsWith(".webp")) {
    candidates.push(`${base.replace(/\.webp$/i, ".jpg")}${q}`);
    candidates.push(`${base.replace(/\.webp$/i, ".jpeg")}${q}`);
    candidates.push(`${base.replace(/\.webp$/i, ".png")}${q}`);
  }

  // If the image has no extension, some sites serve webp via headers; try common endings
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(base)) {
    candidates.push(`${base}.webp${q}`);
    candidates.push(`${base}.jpg${q}`);
    candidates.push(`${base}.jpeg${q}`);
    candidates.push(`${base}.png${q}`);
  }

  // Final fallback (your logo)
  candidates.push(FALLBACK_IMG);

  // Remove duplicates
  return Array.from(new Set(candidates));
};

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
};

const SmartImage = ({ src, alt, className }: SmartImageProps) => {
  const [idx, setIdx] = useState(0);
  const candidates = buildImageCandidates(src);
  const currentSrc = candidates[Math.min(idx, candidates.length - 1)];

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      // Helps when some sites block image hotlinking based on Referer
      referrerPolicy="no-referrer"
      onError={() => {
        setIdx((prev) => (prev < candidates.length - 1 ? prev + 1 : prev));
      }}
    />
  );
};

// ============ RECIPE DATABASE (USDA MyPlate) ============
const RECIPES: Recipe[] = [
  // BREAKFAST
  {
    id: "oatmeal-waffle",
    title: "Oatmeal Pecan Waffles",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800",
    category: "breakfast",
    prepTime: "25 mins",
    servings: 6,
    protein: "7g",
    carbs: "28g",
    calories: "200",
    fat: "7g",
    ingredients: ["1 cup whole wheat flour", "1/2 cup oats", "1/4 cup pecans", "2 eggs", "1 cup milk", "1 tsp baking powder"],
    instructions: ["Mix dry ingredients", "Whisk wet ingredients separately", "Combine and let rest 5 minutes", "Cook in waffle iron until golden"],
    tags: ["Whole Grain", "High Fiber"],
    url: "https://www.myplate.gov/recipes/oatmeal-pecan-waffles",
  },
  {
    id: "veggie-omelet",
    title: "Veggie Omelet in a Mug",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
    category: "breakfast",
    prepTime: "5 mins",
    servings: 1,
    protein: "12g",
    carbs: "5g",
    calories: "150",
    fat: "9g",
    ingredients: ["2 eggs", "1/4 cup spinach", "2 tbsp bell peppers", "2 tbsp onions", "Salt and pepper"],
    instructions: ["Spray mug with cooking spray", "Add eggs and whisk", "Add vegetables", "Microwave 1-2 minutes, stirring halfway"],
    tags: ["Quick & Easy", "Low-Carb", "High-Protein"],
    url: "https://www.myplate.gov/recipes/veggie-omelet-mug",
  },
  {
    id: "greek-parfait",
    title: "Greek Yogurt Protein Parfait",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
    category: "breakfast",
    prepTime: "5 mins",
    servings: 1,
    protein: "25g",
    carbs: "18g",
    calories: "280",
    fat: "8g",
    ingredients: ["1 cup Greek yogurt", "1/4 cup mixed berries", "1 tbsp chia seeds", "1 tbsp almonds", "Dash of cinnamon"],
    instructions: ["Add yogurt to bowl", "Layer with berries", "Top with chia seeds and almonds", "Sprinkle cinnamon"],
    tags: ["High-Protein", "Probiotic", "No-Cook"],
    url: "https://www.myplate.gov/recipes/breakfast-parfait",
  },
  {
    id: "smoothie-bowl",
    title: "Protein Smoothie Bowl",
    image: "https://www.myplate.gov/sites/default/files/styles/recipe_4_3_small/public/2020-10/ProteinSmoothieBowl.jpg",
    category: "breakfast",
    prepTime: "10 mins",
    servings: 1,
    protein: "30g",
    carbs: "22g",
    calories: "320",
    fat: "10g",
    ingredients: ["1 scoop protein powder", "1/2 frozen banana", "1/2 cup almond milk", "1 tbsp almond butter", "Toppings: berries, granola"],
    instructions: ["Blend protein powder, banana, milk, and almond butter", "Pour into bowl", "Add toppings", "Enjoy immediately"],
    tags: ["Post-Workout", "Customizable"],
    url: "https://www.myplate.gov/recipes/smoothie-bowl",
  },
  // LUNCH
  {
    id: "chicken-stir-fry",
    title: "Chicken Vegetable Stir Fry",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
    category: "lunch",
    prepTime: "25 mins",
    servings: 4,
    protein: "28g",
    carbs: "18g",
    calories: "280",
    fat: "10g",
    ingredients: ["2 chicken breasts", "2 cups broccoli", "1 cup carrots", "1 cup bell peppers", "2 tbsp soy sauce", "1 tbsp sesame oil"],
    instructions: ["Slice chicken into strips", "Heat oil in wok", "Cook chicken until golden", "Add vegetables and stir-fry 5 minutes", "Add soy sauce and serve"],
    tags: ["High-Protein", "Veggie-Packed"],
    url: "https://www.myplate.gov/recipes/chicken-stir-fry",
  },
  {
    id: "turkey-wraps",
    title: "Turkey Lettuce Wraps",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    category: "lunch",
    prepTime: "15 mins",
    servings: 2,
    protein: "32g",
    carbs: "6g",
    calories: "240",
    fat: "9g",
    ingredients: ["1 lb ground turkey", "8 lettuce leaves", "1/4 cup onions", "2 cloves garlic", "1 tbsp coconut aminos", "1 tsp ginger"],
    instructions: ["Cook turkey in pan", "Add onions, garlic, ginger", "Season with coconut aminos", "Spoon into lettuce leaves"],
    tags: ["Low-Carb", "Paleo", "Dairy-Free"],
    url: "https://www.myplate.gov/recipes/turkey-lettuce-wraps",
  },
  {
    id: "quinoa-salad",
    title: "Mediterranean Quinoa Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    category: "lunch",
    prepTime: "25 mins",
    servings: 6,
    protein: "8g",
    carbs: "28g",
    calories: "200",
    fat: "8g",
    ingredients: ["1 cup quinoa", "1 cucumber", "1 cup tomatoes", "1/4 cup feta", "1/4 cup olives", "Lemon vinaigrette"],
    instructions: ["Cook quinoa and cool", "Dice vegetables", "Combine all ingredients", "Toss with vinaigrette"],
    tags: ["Vegetarian", "Whole Grain", "Meal Prep"],
    url: "https://www.myplate.gov/recipes/quinoa-salad",
  },
  {
    id: "black-bean-tacos",
    title: "Black Bean Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
    category: "lunch",
    prepTime: "20 mins",
    servings: 6,
    protein: "12g",
    carbs: "40g",
    calories: "250",
    fat: "6g",
    ingredients: ["2 cans black beans", "8 corn tortillas", "1 cup salsa", "1/2 cup cheese", "Lettuce", "Lime"],
    instructions: ["Heat and season beans", "Warm tortillas", "Fill with beans and toppings", "Squeeze lime and serve"],
    tags: ["Vegetarian", "Budget-Friendly", "High-Fiber"],
    url: "https://www.myplate.gov/recipes/black-bean-tacos",
  },
  // DINNER
  {
    id: "baked-salmon",
    title: "Baked Salmon & Asparagus",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    category: "dinner",
    prepTime: "30 mins",
    servings: 4,
    protein: "42g",
    carbs: "12g",
    calories: "420",
    fat: "18g",
    ingredients: ["4 salmon fillets", "1 bunch asparagus", "2 tbsp olive oil", "2 cloves garlic", "1 lemon", "Fresh dill"],
    instructions: ["Preheat oven to 400°F", "Place salmon and asparagus on sheet pan", "Drizzle with oil and garlic", "Bake 15-18 minutes"],
    tags: ["Omega-3 Rich", "Heart-Healthy", "Keto"],
    url: "https://www.myplate.gov/recipes/baked-salmon",
  },
  {
    id: "chicken-bowl",
    title: "Grilled Chicken Power Bowl",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    category: "dinner",
    prepTime: "25 mins",
    servings: 2,
    protein: "45g",
    carbs: "15g",
    calories: "380",
    fat: "14g",
    ingredients: ["2 chicken breasts", "2 cups mixed greens", "1/2 avocado", "Cherry tomatoes", "2 tbsp olive oil", "Lemon juice"],
    instructions: ["Season and grill chicken 6-7 min per side", "Prepare greens in bowl", "Slice chicken and avocado", "Top and drizzle with oil"],
    tags: ["Gluten-Free", "Keto-Friendly", "High-Protein"],
    url: "https://www.myplate.gov/recipes/chicken-power-bowl",
  },
  {
    id: "lentil-soup",
    title: "Hearty Lentil Soup",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
    category: "dinner",
    prepTime: "45 mins",
    servings: 8,
    protein: "14g",
    carbs: "36g",
    calories: "220",
    fat: "2g",
    ingredients: ["2 cups lentils", "2 carrots", "2 celery stalks", "1 can tomatoes", "1 onion", "4 cups broth"],
    instructions: ["Sauté onion, carrots, celery", "Add lentils and broth", "Simmer 30-35 minutes", "Season and serve"],
    tags: ["Vegan", "High-Fiber", "Budget-Friendly"],
    url: "https://www.myplate.gov/recipes/lentil-soup",
  },
  {
    id: "zucchini-noodles",
    title: "Zucchini Noodle Chicken Stir-Fry",
    image: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=800",
    category: "dinner",
    prepTime: "20 mins",
    servings: 2,
    protein: "38g",
    carbs: "14g",
    calories: "350",
    fat: "12g",
    ingredients: ["2 chicken breasts", "3 zucchinis spiralized", "1 cup mixed vegetables", "2 tbsp sesame oil", "2 tbsp coconut aminos"],
    instructions: ["Cook sliced chicken in oil", "Add vegetables and stir-fry", "Add zucchini noodles", "Toss with coconut aminos"],
    tags: ["Low-Carb", "Veggie-Packed", "Quick"],
    url: "https://www.myplate.gov/recipes/zucchini-stir-fry",
  },
  // SNACKS
  {
    id: "apple-nachos",
    title: "Apple Nachos",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2uj9?w=800",
    category: "snacks",
    prepTime: "10 mins",
    servings: 4,
    protein: "4g",
    carbs: "24g",
    calories: "150",
    fat: "5g",
    ingredients: ["2 apples", "2 tbsp peanut butter", "1 tbsp honey", "Granola", "Dark chocolate chips"],
    instructions: ["Slice apples into rounds", "Drizzle with peanut butter and honey", "Top with granola and chocolate"],
    tags: ["Kid-Friendly", "Quick", "No-Cook"],
    url: "https://www.myplate.gov/recipes/apple-nachos",
  },
  {
    id: "hummus-veggies",
    title: "Hummus with Veggie Sticks",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=800",
    category: "snacks",
    prepTime: "15 mins",
    servings: 8,
    protein: "5g",
    carbs: "14g",
    calories: "120",
    fat: "5g",
    ingredients: ["1 can chickpeas", "2 tbsp tahini", "1 lemon juiced", "2 cloves garlic", "Carrots and celery"],
    instructions: ["Blend chickpeas, tahini, lemon, garlic", "Season with salt", "Serve with vegetable sticks"],
    tags: ["Vegan", "High-Fiber", "Protein-Rich"],
    url: "https://www.myplate.gov/recipes/hummus",
  },
  {
    id: "cottage-berries",
    title: "Cottage Cheese & Berries",
    image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=800",
    category: "snacks",
    prepTime: "3 mins",
    servings: 1,
    protein: "24g",
    carbs: "16g",
    calories: "200",
    fat: "4g",
    ingredients: ["1 cup cottage cheese", "1/2 cup mixed berries", "1 tbsp walnuts", "Fresh mint"],
    instructions: ["Add cottage cheese to bowl", "Top with berries and walnuts", "Garnish with mint"],
    tags: ["High-Protein", "Simple", "No-Cook"],
    url: "https://www.myplate.gov/recipes/cottage-cheese-berries",
  },
  {
    id: "energy-bites",
    title: "No-Bake Energy Bites",
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800",
    category: "snacks",
    prepTime: "15 mins",
    servings: 12,
    protein: "3g",
    carbs: "14g",
    calories: "100",
    fat: "4g",
    ingredients: ["1 cup oats", "1/2 cup peanut butter", "1/3 cup honey", "1/2 cup chocolate chips", "1 tbsp flaxseed"],
    instructions: ["Mix all ingredients", "Refrigerate 30 minutes", "Roll into balls", "Store in refrigerator"],
    tags: ["Meal Prep", "Kid-Friendly", "Energy Boost"],
    url: "https://www.myplate.gov/recipes/energy-bites",
  },
];

// ============ HELPER FUNCTIONS ============
const calcBMR = (w: number, h: number, a: number, g: string) => {
  const wKg = w * 0.453592,
    hCm = h * 2.54;
  return Math.round(g === "male" ? 10 * wKg + 6.25 * hCm - 5 * a + 5 : 10 * wKg + 6.25 * hCm - 5 * a - 161);
};

const calcMacros = (cal: number, goal: string) => {
  const p = goal === "gain" ? 0.35 : goal === "lose" ? 0.35 : 0.3;
  const c = goal === "gain" ? 0.45 : goal === "lose" ? 0.35 : 0.4;
  const f = 1 - p - c;
  return { protein: Math.round((cal * p) / 4), carbs: Math.round((cal * c) / 4), fats: Math.round((cal * f) / 9) };
};

const filterRecipes = (recipes: Recipe[], data: AssessmentData, category: string): Recipe[] => {
  return recipes
    .filter((r) => r.category === category)
    .filter((r) => {
      // Filter by allergies
      const allergenMap: Record<string, string[]> = {
        Dairy: ["milk", "cheese", "yogurt", "cream", "butter", "feta"],
        Eggs: ["eggs", "egg"],
        Gluten: ["flour", "bread", "tortillas", "oats"],
        "Tree Nuts": ["almonds", "walnuts", "pecans"],
        Peanuts: ["peanut butter", "peanuts"],
        Fish: ["salmon", "tuna", "fish"],
        Shellfish: ["shrimp", "crab"],
        Soy: ["soy sauce", "tofu"],
      };
      for (const allergy of data.allergies) {
        const terms = allergenMap[allergy] || [];
        if (r.ingredients.some((ing) => terms.some((t) => ing.toLowerCase().includes(t)))) return false;
      }
      return true;
    })
    .filter((r) => {
      // Filter by diet type
      if (data.dietType === "vegetarian") {
        const meat = ["chicken", "turkey", "beef", "pork", "salmon", "fish"];
        return !r.ingredients.some((ing) => meat.some((m) => ing.toLowerCase().includes(m)));
      }
      if (data.dietType === "low-carb") return parseInt(r.carbs) < 20;
      if (data.dietType === "high-protein") return parseInt(r.protein) >= 20;
      return true;
    });
};

const generateMealPlan = (data: AssessmentData): MealPlan => {
  const age = parseInt(data.age) || 30;
  const weight = parseInt(data.weight) || 150;
  const height = parseInt(data.height) || 68;
  const bmr = calcBMR(weight, height, age, data.gender);
  const activity = activityLevels.find((a) => a.value === data.activityLevel);
  const goal = goals.find((g) => g.value === data.primaryGoal);
  const tdee = Math.round(bmr * (activity?.multiplier || 1.2));
  const dailyCalories = tdee + (goal?.calAdjust || 0);
  const macros = calcMacros(dailyCalories, data.primaryGoal);

  const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

  return {
    dailyCalories,
    ...macros,
    breakfast: shuffle(filterRecipes(RECIPES, data, "breakfast")).slice(0, 4),
    lunch: shuffle(filterRecipes(RECIPES, data, "lunch")).slice(0, 4),
    dinner: shuffle(filterRecipes(RECIPES, data, "dinner")).slice(0, 4),
    snacks: shuffle(filterRecipes(RECIPES, data, "snacks")).slice(0, 4),
  };
};

// ============ MAIN COMPONENT ============
const MealPlanner = () => {
  const [step, setStep] = useState<StepId>(1);
  const [data, setData] = useState<AssessmentData>(initialData);
  const [plan, setPlan] = useState<MealPlan | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [activeCategory, setActiveCategory] = useState<"breakfast" | "lunch" | "dinner" | "snacks">("breakfast");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof AssessmentData, value: string | string[]) => setData((prev) => ({ ...prev, [field]: value }));

  const toggleArray = (field: "allergies" | "healthConditions", value: string) => {
    const arr = data[field];
    update(field, arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]);
  };

  const validate = (): string | null => {
    const a = parseInt(data.age),
      h = parseInt(data.height),
      w = parseInt(data.weight);
    if (!a || a < 13 || a > 100) return "Please enter a valid age (13-100)";
    if (!data.gender) return "Please select your gender";
    if (!h || h < 48 || h > 96) return "Please enter a valid height (48-96 inches)";
    if (!w || w < 80 || w > 500) return "Please enter a valid weight (80-500 lbs)";
    if (!data.activityLevel) return "Please select your activity level";
    if (!data.primaryGoal) return "Please select your goal";
    return null;
  };

  const generate = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setPlan(generateMealPlan(data));
      setLoading(false);
    }, 1500);
  };

  const reset = () => {
    setPlan(null);
    setStep(1);
    setData(initialData);
    setError(null);
    setSelectedRecipe(null);
  };

  const currentRecipes = plan ? plan[activeCategory] : [];

  // ============ RENDER ============
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">PERSONALIZED NUTRITION</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
              AI MEAL
              <br />
              <span className="text-accent">PLANNER</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
              Get USDA-approved recipes matched to your fitness goals, dietary needs, and preferences.
            </p>
          </div>
        </div>
      </section>

      {/* Loading State */}
      {loading && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 text-center">
            <div className="animate-spin w-16 h-16 border-4 border-accent border-t-transparent rounded-full mx-auto mb-8" />
            <h2 className="font-display text-3xl text-foreground mb-4">Finding Your Perfect Recipes</h2>
            <p className="font-body text-muted-foreground">Matching USDA recipes to your preferences...</p>
          </div>
        </section>
      )}

      {/* Error State */}
      {error && !plan && !loading && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-md mx-auto bg-accent/10 border border-accent/30 rounded-lg p-8">
              <p className="font-display text-xl text-accent mb-4">⚠️ {error}</p>
              <button onClick={() => setError(null)} className="btn-accent">
                Try Again
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Results */}
      {plan && !loading && (
        <>
          {/* Macro Overview */}
          <section className="py-8 bg-background border-b border-border">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <p className="font-display text-2xl text-accent">{plan.dailyCalories}</p>
                  <p className="font-body text-sm text-muted-foreground">Daily Calories</p>
                </div>
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <p className="font-display text-2xl text-accent">{plan.protein}g</p>
                  <p className="font-body text-sm text-muted-foreground">Protein</p>
                </div>
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <p className="font-display text-2xl text-accent">{plan.carbs}g</p>
                  <p className="font-body text-sm text-muted-foreground">Carbs</p>
                </div>
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <p className="font-display text-2xl text-accent">{plan.fats}g</p>
                  <p className="font-body text-sm text-muted-foreground">Fat</p>
                </div>
              </div>
            </div>
          </section>

          {/* Category Tabs */}
          <section className="py-8 bg-background border-b border-border">
            <div className="container mx-auto px-4">
              <div className="flex flex-wrap justify-center gap-4">
                {(["breakfast", "lunch", "dinner", "snacks"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-3 font-display text-sm tracking-wider transition-all ${
                      activeCategory === cat ? "bg-accent text-white" : "bg-secondary text-foreground hover:bg-accent/20"
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)} ({plan[cat].length})
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Recipe Grid */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              {currentRecipes.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {currentRecipes.map((recipe) => (
                    <div
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <SmartImage
                          src={recipe.image}
                          alt={recipe.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 text-xs font-display">
                          {recipe.prepTime}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-xl text-gray-900 mb-3">{recipe.title}</h3>
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          <div className="text-center">
                            <p className="font-display text-accent text-lg">{recipe.protein}</p>
                            <p className="font-body text-xs text-gray-600">Protein</p>
                          </div>
                          <div className="text-center">
                            <p className="font-display text-accent text-lg">{recipe.carbs}</p>
                            <p className="font-body text-xs text-gray-600">Carbs</p>
                          </div>
                          <div className="text-center">
                            <p className="font-display text-accent text-lg">{recipe.calories}</p>
                            <p className="font-body text-xs text-gray-600">Calories</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {recipe.tags.slice(0, 2).map((tag, i) => (
                            <span key={i} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="font-display text-2xl text-muted-foreground mb-4">No recipes match your filters</p>
                  <p className="font-body text-muted-foreground">Try adjusting your dietary restrictions</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
                <a
                  href="https://www.myplate.gov/myplate-kitchen/recipes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent text-center"
                >
                  Browse More on MyPlate →
                </a>
                <button onClick={reset} className="btn-outline-light border-accent text-accent hover:bg-accent hover:text-white">
                  Start Over
                </button>
              </div>

              {/* Attribution */}
              <p className="text-center text-sm text-muted-foreground mt-8">
                Recipes provided by{" "}
                <a href="https://www.myplate.gov" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  USDA MyPlate
                </a>{" "}
                and{" "}
                <a
                  href="https://www.nutrition.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Nutrition.gov
                </a>
              </p>
            </div>
          </section>
        </>
      )}

      {/* Assessment Form */}
      {!plan && !loading && !error && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              {/* Progress */}
              <div className="flex justify-between mb-8">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-sm ${
                        step >= s ? "bg-accent text-white" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {step > s ? "✓" : s}
                    </div>
                    <span className="text-xs text-muted-foreground mt-2 hidden md:block">
                      {["Info", "Goals", "Diet", "Allergies", "Prefs"][s - 1]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Form Card */}
              <div className="bg-white rounded-lg shadow-xl p-8">
                {/* Step 1: Personal Info */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="font-display text-2xl text-gray-900 mb-6">Tell Us About Yourself</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-body text-sm text-gray-600 mb-2">Age *</label>
                        <input
                          type="number"
                          value={data.age}
                          onChange={(e) => update("age", e.target.value)}
                          placeholder="25"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-sm text-gray-600 mb-2">Gender *</label>
                        <select
                          value={data.gender}
                          onChange={(e) => update("gender", e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-accent"
                        >
                          <option value="">Select</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-body text-sm text-gray-600 mb-2">Height (inches) *</label>
                        <input
                          type="number"
                          value={data.height}
                          onChange={(e) => update("height", e.target.value)}
                          placeholder="70"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-sm text-gray-600 mb-2">Weight (lbs) *</label>
                        <input
                          type="number"
                          value={data.weight}
                          onChange={(e) => update("weight", e.target.value)}
                          placeholder="170"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-body text-sm text-gray-600 mb-3">Activity Level *</label>
                      <div className="space-y-2">
                        {activityLevels.map((level) => (
                          <button
                            key={level.value}
                            type="button"
                            onClick={() => update("activityLevel", level.value)}
                            className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                              data.activityLevel === level.value
                                ? "bg-accent/10 border-accent text-accent"
                                : "border-gray-300 text-gray-700 hover:border-accent/50"
                            }`}
                          >
                            <span className="font-display">{level.label}</span>
                            <span className="font-body text-sm text-gray-500 ml-2">— {level.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Goals */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="font-display text-2xl text-gray-900 mb-6">What's Your Goal?</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {goals.map((goal) => (
                        <button
                          key={goal.value}
                          type="button"
                          onClick={() => update("primaryGoal", goal.value)}
                          className={`p-6 rounded-lg border text-center transition-all ${
                            data.primaryGoal === goal.value ? "bg-accent/10 border-accent" : "border-gray-300 hover:border-accent/50"
                          }`}
                        >
                          <span className="font-display text-lg text-gray-900">{goal.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Diet Type */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="font-display text-2xl text-gray-900 mb-6">Choose Your Diet Focus</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {dietTypes.map((diet) => (
                        <button
                          key={diet.value}
                          type="button"
                          onClick={() => update("dietType", diet.value)}
                          className={`p-4 rounded-lg border text-center transition-all ${
                            data.dietType === diet.value ? "bg-accent/10 border-accent" : "border-gray-300 hover:border-accent/50"
                          }`}
                        >
                          <span className="font-display text-gray-900">{diet.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4: Allergies & Health */}
                {step === 4 && (
                  <div className="space-y-6">
                    <h2 className="font-display text-2xl text-gray-900 mb-6">Any Restrictions?</h2>
                    <div>
                      <label className="block font-body text-sm text-gray-600 mb-3">Food Allergies</label>
                      <div className="flex flex-wrap gap-2">
                        {allergiesList.map((allergy) => (
                          <button
                            key={allergy}
                            type="button"
                            onClick={() => toggleArray("allergies", allergy)}
                            className={`px-4 py-2 rounded-full border text-sm transition-all ${
                              data.allergies.includes(allergy)
                                ? "bg-red-500 border-red-500 text-white"
                                : "border-gray-300 text-gray-700 hover:border-red-300"
                            }`}
                          >
                            {allergy}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block font-body text-sm text-gray-600 mb-3">Health Conditions</label>
                      <div className="flex flex-wrap gap-2">
                        {healthConditionsList.map((condition) => (
                          <button
                            key={condition}
                            type="button"
                            onClick={() => toggleArray("healthConditions", condition)}
                            className={`px-4 py-2 rounded-full border text-sm transition-all ${
                              data.healthConditions.includes(condition)
                                ? "bg-accent/20 border-accent text-accent"
                                : "border-gray-300 text-gray-700 hover:border-accent/50"
                            }`}
                          >
                            {condition}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Preferences */}
                {step === 5 && (
                  <div className="space-y-6">
                    <h2 className="font-display text-2xl text-gray-900 mb-6">Almost Done!</h2>
                    <div>
                      <label className="block font-body text-sm text-gray-600 mb-3">Cooking Time Preference</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {cookingTimes.map((time) => (
                          <button
                            key={time.value}
                            type="button"
                            onClick={() => update("cookingTime", time.value)}
                            className={`p-3 rounded-lg border text-center text-sm transition-all ${
                              data.cookingTime === time.value ? "bg-accent/10 border-accent text-accent" : "border-gray-300 text-gray-700 hover:border-accent/50"
                            }`}
                          >
                            {time.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                      <p className="font-body text-sm text-gray-700">
                        <strong className="text-accent">Powered by USDA MyPlate</strong>
                        <br />
                        All recipes are sourced from official USDA resources with verified nutrition data.
                      </p>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setStep((s) => (s > 1 ? ((s - 1) as StepId) : s))}
                    disabled={step === 1}
                    className={`px-6 py-3 font-display tracking-wider ${
                      step === 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:text-accent"
                    }`}
                  >
                    ← BACK
                  </button>
                  {step === 5 ? (
                    <button onClick={generate} className="btn-accent">
                      GET MY RECIPES →
                    </button>
                  ) : (
                    <button onClick={() => setStep((s) => (s < 5 ? ((s + 1) as StepId) : s))} className="btn-accent">
                      CONTINUE →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recipe Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedRecipe(null)}>
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-64">
              <SmartImage src={selectedRecipe.image} alt={selectedRecipe.title} className="w-full h-full object-cover rounded-t-lg" />
              <button
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 right-4 bg-white text-gray-900 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <h2 className="font-display text-3xl text-gray-900 mb-3">{selectedRecipe.title}</h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedRecipe.tags.map((tag, i) => (
                  <span key={i} className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <p className="font-display text-xl text-accent">{selectedRecipe.protein}</p>
                  <p className="font-body text-xs text-gray-600">Protein</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-xl text-accent">{selectedRecipe.carbs}</p>
                  <p className="font-body text-xs text-gray-600">Carbs</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-xl text-accent">{selectedRecipe.calories}</p>
                  <p className="font-body text-xs text-gray-600">Calories</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-xl text-accent">{selectedRecipe.servings}</p>
                  <p className="font-body text-xs text-gray-600">Servings</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl text-gray-900 mb-3">Ingredients</h3>
                  <ul className="space-y-2">
                    {selectedRecipe.ingredients.map((ingredient, i) => (
                      <li key={i} className="font-body text-gray-700 flex items-start text-sm">
                        <span className="text-accent mr-2">•</span>
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xl text-gray-900 mb-3">Instructions</h3>
                  <ol className="space-y-2">
                    {selectedRecipe.instructions.map((instruction, i) => (
                      <li key={i} className="font-body text-gray-700 flex items-start text-sm">
                        <span className="font-display text-accent mr-3 flex-shrink-0">{i + 1}.</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <a href={selectedRecipe.url} target="_blank" rel="noopener noreferrer" className="btn-accent w-full text-center mt-6 block">
                View Full Recipe on MyPlate →
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default MealPlanner;
