var mealImage = document.getElementById("meal-image");
var reviewRate = document.getElementById("review-rate");
var reviewNumber = document.getElementById("reviews-number");
var prepTime = document.getElementById("prep-time");
var cookTime = document.getElementById("cook-time");
var serving = document.getElementById("servings");
var level = document.getElementById("level");
var country = document.getElementById("country");
var mealName = document.getElementById("meal-name");
var mealDesc = document.getElementById("meal-desc");
var hiddenMessage = document.getElementById("hidden-message");
var ingredients = document.getElementById("ingredients");
var instructions = document.getElementById("instructions");
var calories = document.getElementById("calories");
var protein = document.getElementById("protein");
var carbohydrates = document.getElementById("carbohydrates");
var fat = document.getElementById("fat");
var fiber = document.getElementById("fiber");
var sodium = document.getElementById("sodium");
var tipstabPane = document.getElementById("tips-tab-pane");

var meals = [
  {
    country: "Italy",
    mealName: "Spaghetti Bolognese",
    mealDesc: "Classic Italian pasta with rich meat sauce",
    image: "images/Spaghetti Bolognese.jpg",
    reviewNumber: 210,
    rateNumber: 4.7,
    prepTime: "15 min",
    cookTime: "40 min",
    servings: 2,
    level: "medium",
    ingredients: [
      "Spaghetti",
      "Ground beef",
      "Tomato sauce",
      "Onion",
      "Garlic",
    ],
    instructions: [
      "Boil pasta",
      "Cook beef with onion",
      "Add sauce",
      "Mix with pasta",
    ],
    calories: 520,
    protein: "25g",
    carbohydrates: "60g",
    fat: "18g",
    fiber: "6g",
    sodium: "600mg",
    tips: ["Use fresh basil", "Add parmesan on top"],
  },

  {
    country: "Japan",
    mealName: "Sushi Bowl",
    mealDesc: "Healthy rice bowl with fresh fish and veggies",
    image: "images/Sushi Bowl.jpg",
    reviewNumber: 180,
    rateNumber: 4.8,
    prepTime: "20 min",
    cookTime: "20 min",
    servings: 2,
    level: "easy",
    ingredients: ["Rice", "Salmon", "Avocado", "Cucumber", "Soy sauce"],
    instructions: ["Cook rice", "Slice ingredients", "Assemble bowl"],
    calories: 450,
    protein: "22g",
    carbohydrates: "55g",
    fat: "15g",
    fiber: "5g",
    sodium: "500mg",
    tips: ["Use sushi rice", "Add sesame seeds"],
  },

  {
    country: "Mexico",
    mealName: "Chicken Tacos",
    mealDesc: "Spicy grilled chicken tacos",
    image: "images/Chicken Tacos.jpg",
    reviewNumber: 150,
    rateNumber: 4.6,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 3,
    level: "easy",
    ingredients: ["Chicken", "Tortillas", "Lettuce", "Tomato", "Cheese"],
    instructions: ["Grill chicken", "Prepare toppings", "Fill tortillas"],
    calories: 480,
    protein: "30g",
    carbohydrates: "40g",
    fat: "20g",
    fiber: "4g",
    sodium: "550mg",
    tips: ["Add lime juice", "Use spicy sauce"],
  },

  {
    country: "USA",
    mealName: "Cheeseburger",
    mealDesc: "Juicy grilled burger with cheese",
    image: "images/Cheeseburger.jpg",
    reviewNumber: 300,
    rateNumber: 4.5,
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 1,
    level: "easy",
    ingredients: ["Beef patty", "Bun", "Cheese", "Lettuce", "Tomato"],
    instructions: ["Grill patty", "Assemble burger"],
    calories: 700,
    protein: "35g",
    carbohydrates: "45g",
    fat: "40g",
    fiber: "3g",
    sodium: "800mg",
    tips: ["Toast the bun", "Add pickles"],
  },

  {
    country: "India",
    mealName: "Chicken Curry",
    mealDesc: "Spicy and creamy chicken curry",
    image: "images/Chicken Curry.jpg",
    reviewNumber: 220,
    rateNumber: 4.9,
    prepTime: "20 min",
    cookTime: "45 min",
    servings: 3,
    level: "medium",
    ingredients: ["Chicken", "Curry spices", "Tomato", "Onion", "Cream"],
    instructions: ["Cook spices", "Add chicken", "Simmer with sauce"],
    calories: 600,
    protein: "32g",
    carbohydrates: "35g",
    fat: "30g",
    fiber: "6g",
    sodium: "700mg",
    tips: ["Serve with rice", "Adjust spice level"],
  },

  {
    country: "France",
    mealName: "Omelette",
    mealDesc: "Classic fluffy egg omelette",
    image: "images/Omelette.jpg",
    reviewNumber: 95,
    rateNumber: 4.3,
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 1,
    level: "easy",
    ingredients: ["Eggs", "Butter", "Salt", "Cheese"],
    instructions: ["Beat eggs", "Cook in pan", "Fold and serve"],
    calories: 300,
    protein: "18g",
    carbohydrates: "2g",
    fat: "24g",
    fiber: "0g",
    sodium: "300mg",
    tips: ["Use low heat", "Don’t overcook"],
  },

  {
    country: "Greece",
    mealName: "Greek Salad",
    mealDesc: "Fresh salad with feta cheese",
    image: "images/Greek Salad.avif",
    reviewNumber: 130,
    rateNumber: 4.6,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 2,
    level: "easy",
    ingredients: ["Tomato", "Cucumber", "Feta", "Olives", "Olive oil"],
    instructions: ["Chop vegetables", "Mix together", "Add dressing"],
    calories: 220,
    protein: "6g",
    carbohydrates: "10g",
    fat: "18g",
    fiber: "3g",
    sodium: "400mg",
    tips: ["Use fresh veggies", "Add oregano"],
  },

  {
    country: "China",
    mealName: "Fried Rice",
    mealDesc: "Stir-fried rice with vegetables and eggs",
    image: "images/Fried Rice.jpg",
    reviewNumber: 175,
    rateNumber: 4.4,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 2,
    level: "easy",
    ingredients: ["Rice", "Eggs", "Vegetables", "Soy sauce"],
    instructions: ["Cook rice", "Stir fry ingredients", "Mix together"],
    calories: 400,
    protein: "12g",
    carbohydrates: "65g",
    fat: "10g",
    fiber: "4g",
    sodium: "500mg",
    tips: ["Use cold rice", "Add green onions"],
  },

  {
    country: "Egypt",
    mealName: "Koshari",
    mealDesc: "Traditional Egyptian mix of rice, pasta, and lentils",
    image: "images/Koshari.jpg",
    reviewNumber: 260,
    rateNumber: 4.8,
    prepTime: "20 min",
    cookTime: "40 min",
    servings: 3,
    level: "medium",
    ingredients: ["Rice", "Lentils", "Pasta", "Chickpeas", "Tomato sauce"],
    instructions: [
      "Cook rice and lentils",
      "Boil pasta",
      "Assemble and add sauce",
    ],
    calories: 550,
    protein: "20g",
    carbohydrates: "85g",
    fat: "12g",
    fiber: "10g",
    sodium: "650mg",
    tips: ["Add crispy onions", "Use spicy sauce"],
  },

  {
    country: "Thailand",
    mealName: "Pad Thai",
    mealDesc: "Sweet and savory stir-fried noodles",
    image: "images/Pad Thai.jpg",
    reviewNumber: 200,
    rateNumber: 4.7,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 2,
    level: "medium",
    ingredients: ["Rice noodles", "Shrimp", "Eggs", "Peanuts", "Sauce"],
    instructions: ["Soak noodles", "Cook shrimp", "Mix all ingredients"],
    calories: 500,
    protein: "22g",
    carbohydrates: "70g",
    fat: "14g",
    fiber: "5g",
    sodium: "600mg",
    tips: ["Add lime", "Use tamarind sauce"],
  },
];
var randomMeal = meals[Math.floor(Math.random() * meals.length)];
displayMeal();

function displayMeal() {
  mealImage.src = randomMeal.image;
  reviewNumber.textContent = `(${randomMeal.reviewNumber})`;
  reviewRate.textContent = randomMeal.rateNumber;
  prepTime.textContent = randomMeal.prepTime;
  cookTime.textContent = randomMeal.cookTime;
  serving.textContent = `${randomMeal.servings} people`;
  level.textContent = randomMeal.level;
  country.textContent = randomMeal.country;
  mealName.textContent = randomMeal.mealName;
  mealDesc.textContent = randomMeal.mealDesc;
  checkTime();
  ingredientsLoop();
  instructionsLoop();
  calories.textContent = randomMeal.calories;
  protein.textContent = randomMeal.protein;
  carbohydrates.textContent = randomMeal.carbohydrates;
  fat.textContent = randomMeal.fat;
  fiber.textContent = randomMeal.fiber;
  sodium.textContent = randomMeal.sodium;
  tipsLoop();
}

function checkTime() {
  var prep = parseInt(randomMeal.prepTime);
  var cook = parseInt(randomMeal.cookTime);
  if (prep + cook > 45) {
    hiddenMessage.classList.remove("d-none");
    hiddenMessage.classList.add("d-flex");
  } else {
    hiddenMessage.classList.add("d-none");
  }
}

function ingredientsLoop() {
  var cartona = "";
  for (var i = 0; i < randomMeal.ingredients.length; i++) {
    cartona += ` <li>
                        <span class="num">${i + 1}</span>${randomMeal.ingredients[i]}
                      </li>`;
  }
  ingredients.innerHTML = cartona;
}

function instructionsLoop() {
  var cartona = "";
  for (var i = 0; i < randomMeal.instructions.length; i++) {
    cartona += ` <li class="step">
                        <span class="number">${i + 1}</span>
                        <span class="text">
                          ${randomMeal.instructions[i]}
                        </span>
                      </li>`;
  }
  instructions.innerHTML = cartona;
}

function tipsLoop() {
  var cartona = "";
  for (var i = 0; i < randomMeal.tips.length; i++) {
    cartona += `  <div class="tip">
                      <div class="check">✔</div>
                      <p>${randomMeal.tips[i]}</p>
                    </div>`;
  }
  tipstabPane.innerHTML = cartona;
}

function random() {
  randomMeal = meals[Math.floor(Math.random() * meals.length)];
  console.log(randomMeal);
  displayMeal();
}
