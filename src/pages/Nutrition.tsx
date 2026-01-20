import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

type RecipeCategory = "all" | "high-protein" | "low-carb" | "breakfast" | "lunch" | "dinner" | "snacks";

interface Recipe {
  id: number;
  title: string;
  image: string;
  category: RecipeCategory[];
  prepTime: string;
  servings: number;
  protein: string;
  carbs: string;
  calories: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

const recipes: Recipe[] = [
  {
    id: 1,
    title: "Grilled Chicken Power Bowl",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    category: ["high-protein", "lunch", "dinner"],
    prepTime: "25 mins",
    servings: 2,
    protein: "45g",
    carbs: "15g",
    calories: "380",
    ingredients: [
      "2 chicken breasts (6oz each)",
      "2 cups mixed greens",
      "1/2 avocado",
      "1/4 cup cherry tomatoes",
      "2 tbsp olive oil",
      "1 tbsp lemon juice",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, and your choice of spices",
      "Grill chicken for 6-7 minutes per side until fully cooked",
      "Prepare mixed greens in a bowl",
      "Slice grilled chicken and avocado",
      "Top greens with chicken, avocado, and cherry tomatoes",
      "Drizzle with olive oil and lemon juice"
    ],
    tags: ["Gluten-Free", "Dairy-Free", "Keto-Friendly"]
  },
  {
    id: 2,
    title: "Egg White Veggie Scramble",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
    category: ["high-protein", "low-carb", "breakfast"],
    prepTime: "15 mins",
    servings: 1,
    protein: "28g",
    carbs: "8g",
    calories: "220",
    ingredients: [
      "6 egg whites",
      "1/2 cup spinach",
      "1/4 cup bell peppers, diced",
      "1/4 cup mushrooms, sliced",
      "2 tbsp onions, diced",
      "1 tsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat olive oil in a non-stick pan over medium heat",
      "Sauté onions, peppers, and mushrooms for 3-4 minutes",
      "Add spinach and cook until wilted",
      "Pour in egg whites and scramble until cooked through",
      "Season with salt and pepper",
      "Serve immediately"
    ],
    tags: ["Low-Calorie", "Vegetarian", "Gluten-Free"]
  },
  {
    id: 3,
    title: "Salmon & Asparagus",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    category: ["high-protein", "low-carb", "dinner"],
    prepTime: "20 mins",
    servings: 2,
    protein: "42g",
    carbs: "12g",
    calories: "420",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "1 bunch asparagus",
      "2 tbsp olive oil",
      "2 cloves garlic, minced",
      "1 lemon",
      "Fresh dill",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Preheat oven to 400°F (200°C)",
      "Place salmon and asparagus on a baking sheet",
      "Drizzle with olive oil and minced garlic",
      "Season with salt, pepper, and fresh dill",
      "Squeeze lemon juice over salmon",
      "Bake for 15-18 minutes until salmon is cooked through"
    ],
    tags: ["Omega-3 Rich", "Heart-Healthy", "Keto-Friendly"]
  },
  {
    id: 4,
    title: "Greek Yogurt Protein Parfait",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
    category: ["high-protein", "breakfast", "snacks"],
    prepTime: "5 mins",
    servings: 1,
    protein: "25g",
    carbs: "18g",
    calories: "280",
    ingredients: [
      "1 cup Greek yogurt (non-fat)",
      "1/4 cup mixed berries",
      "1 tbsp chia seeds",
      "1 tbsp almonds, sliced",
      "1/2 scoop protein powder (optional)",
      "Dash of cinnamon"
    ],
    instructions: [
      "Add Greek yogurt to a bowl or glass",
      "Mix in protein powder if using",
      "Layer with mixed berries",
      "Top with chia seeds and almonds",
      "Sprinkle cinnamon on top",
      "Enjoy immediately or refrigerate"
    ],
    tags: ["Quick & Easy", "High-Protein", "Probiotic-Rich"]
  },
  {
    id: 5,
    title: "Turkey Lettuce Wraps",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    category: ["high-protein", "low-carb", "lunch"],
    prepTime: "15 mins",
    servings: 2,
    protein: "32g",
    carbs: "6g",
    calories: "240",
    ingredients: [
      "1 lb ground turkey",
      "8 large lettuce leaves",
      "1/4 cup onions, diced",
      "2 cloves garlic, minced",
      "1 tbsp coconut aminos",
      "1 tsp ginger, grated",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook ground turkey in a pan over medium heat",
      "Add onions, garlic, and ginger",
      "Season with coconut aminos, salt, and pepper",
      "Cook until turkey is fully browned",
      "Wash and dry lettuce leaves",
      "Spoon turkey mixture into lettuce leaves and wrap"
    ],
    tags: ["Low-Carb", "Paleo", "Dairy-Free"]
  },
  {
    id: 6,
    title: "Protein-Packed Smoothie Bowl",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800",
    category: ["high-protein", "breakfast", "snacks"],
    prepTime: "10 mins",
    servings: 1,
    protein: "30g",
    carbs: "22g",
    calories: "320",
    ingredients: [
      "1 scoop vanilla protein powder",
      "1/2 banana (frozen)",
      "1/2 cup unsweetened almond milk",
      "1 tbsp almond butter",
      "1/2 cup spinach",
      "Toppings: berries, granola, coconut flakes"
    ],
    instructions: [
      "Add protein powder, banana, almond milk, almond butter, and spinach to blender",
      "Blend until smooth and creamy",
      "Pour into a bowl",
      "Top with your choice of berries, granola, and coconut flakes",
      "Enjoy with a spoon"
    ],
    tags: ["Post-Workout", "Energy Boost", "Customizable"]
  },
  {
    id: 7,
    title: "Zucchini Noodle Chicken Stir-Fry",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
    category: ["high-protein", "low-carb", "dinner"],
    prepTime: "20 mins",
    servings: 2,
    protein: "38g",
    carbs: "14g",
    calories: "350",
    ingredients: [
      "2 chicken breasts, sliced",
      "3 medium zucchinis, spiralized",
      "1 cup mixed vegetables (broccoli, carrots, snap peas)",
      "2 tbsp sesame oil",
      "2 tbsp coconut aminos",
      "2 cloves garlic, minced",
      "1 tsp ginger, grated"
    ],
    instructions: [
      "Heat sesame oil in a large pan or wok",
      "Cook sliced chicken until golden brown",
      "Add garlic, ginger, and mixed vegetables",
      "Stir-fry for 5-6 minutes",
      "Add zucchini noodles and coconut aminos",
      "Toss everything together for 2-3 minutes and serve"
    ],
    tags: ["Low-Carb", "Veggie-Packed", "Quick Dinner"]
  },
  {
    id: 8,
    title: "Cottage Cheese & Berries",
    image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=800",
    category: ["high-protein", "snacks"],
    prepTime: "3 mins",
    servings: 1,
    protein: "24g",
    carbs: "16g",
    calories: "200",
    ingredients: [
      "1 cup low-fat cottage cheese",
      "1/2 cup mixed berries",
      "1 tsp honey (optional)",
      "1 tbsp walnuts, chopped",
      "Fresh mint for garnish"
    ],
    instructions: [
      "Add cottage cheese to a bowl",
      "Top with mixed berries",
      "Drizzle with honey if desired",
      "Sprinkle chopped walnuts on top",
      "Garnish with fresh mint",
      "Enjoy as a snack or light dessert"
    ],
    tags: ["High-Protein", "Probiotic", "Simple"]
  }
];

const Nutrition = () => {
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>("all");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = selectedCategory === "all" 
    ? recipes 
    : recipes.filter(recipe => recipe.category.includes(selectedCategory));

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">FUEL YOUR BODY</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              NUTRITION
              <br />
              <span className="text-accent">THAT PERFORMS</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground">
              High-protein, low-carb recipes designed to support your fitness goals and keep you energized.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { value: "all", label: "All Recipes" },
              { value: "high-protein", label: "High Protein" },
              { value: "low-carb", label: "Low Carb" },
              { value: "breakfast", label: "Breakfast" },
              { value: "lunch", label: "Lunch" },
              { value: "dinner", label: "Dinner" },
              { value: "snacks", label: "Snacks" }
            ].map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value as RecipeCategory)}
                className={`px-6 py-3 font-display text-sm tracking-wider transition-all ${
                  selectedCategory === category.value
                    ? "bg-accent text-white"
                    : "bg-secondary text-foreground hover:bg-accent/20"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => setSelectedRecipe(recipe)}
                className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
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
                    {recipe.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-accent/10 text-accent px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipe Modal - Smaller & Scrollable */}
      {selectedRecipe && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="bg-white rounded-lg max-w-3xl w-full max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="w-full h-full object-cover rounded-t-lg"
              />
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
                {selectedRecipe.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full"
                  >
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
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="font-body text-gray-700 flex items-start text-sm">
                        <span className="text-accent mr-2">•</span>
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xl text-gray-900 mb-3">Instructions</h3>
                  <ol className="space-y-2">
                    {selectedRecipe.instructions.map((instruction, index) => (
                      <li key={index} className="font-body text-gray-700 flex items-start text-sm">
                        <span className="font-display text-accent mr-3 flex-shrink-0">{index + 1}.</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Nutrition;