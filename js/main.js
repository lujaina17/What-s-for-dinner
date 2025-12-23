
var mealName=document.getElementById("name")
var mealDesc= document.getElementById("desc")
var ingredients= document.getElementById('ingredients')
var instructions= document.getElementById('instructions')
var chefTips=document.getElementById('tips')
var calories=document.getElementById('calories')
var protien= document.getElementById('protien')
var carbohydrates=document.getElementById('carbohydrates')
var fats=document.getElementById('fats')
var fiber=document.getElementById('fiber')
var sodium=document.getElementById('sodium')
var difficulty=document.getElementById('difficulty')
var region=document.getElementById('region')
var rating=document.getElementById('rating')
var reviews=document.getElementById('reviews')
var prepTime=document.getElementById('prepTime')
var cookTime=document.getElementById('cookTime')
var img= document.getElementById('imgSource')
var servings=document.getElementById('servings')

var meals = [
  //meal 1//
  {
    name: "Greek Moussaka",
    desc: "Greek Moussaka",
    difficulty: "Intermediate",
    region: "Mediterranean",
    rating: "4.8",
    reviews: "(234 reiview)",
    prepTime: 30,
    cookTime: 60,
    servings: "4 people",
    isExtended: false,
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "minced garlic",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive Oil"
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F)",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
    ],
    chefTips: ["Salting the eggplants removes bitterness and excess moisture.",
  "Let the dish rest before cutting to keep layers intact.",
  "Use lamb with a little fat for richer flavor."],
    nutrition: {
      calories: 40,
      protien: 50,
      carbohydrates:32,
      fats: 0,
      fiber: 20,
      sodium: 20
    },
    imgSource: "images/moussaka.jpeg"
  },
//meal 2//
  {
    name: "Italian Lasagna",
    desc: "Classic Italian Lasagna",
    difficulty: "Intermediate",
    region: "Italian",
    rating: "4.7",
    reviews: "(310 review)",
    prepTime: 25,
    cookTime: 55,
    servings: "6 people",
    isExtended: false,
    ingredients: [
      "Lasagna sheets",
      "500g ground beef",
      "Tomato sauce",
      "Onion",
      "Garlic",
      "Mozzarella cheese",
      "Parmesan cheese",
      "Olive Oil"
    ],
    instructions: [
      "Cook beef with onion and garlic until browned.",
      "Add tomato sauce and simmer for 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer pasta, sauce, and cheese.",
      "Bake for 40 minutes until bubbly."
    ],
    chefTips: [ "Let lasagna rest 10–15 minutes before serving.",
  "Use freshly grated cheese for better melting.",
  "Slightly undercook pasta to avoid sogginess."],
    nutrition: {
      calories: 45,
      protien: 55,
      fats: 10,
      fiber: 15,
      sodium: 25,
      carbohydrates:99
    },
    imgSource: "images/images.jpeg"
  },
//meal 3//
  {
    name: "Chicken Biryani",
    desc: "Spiced Chicken Biryani",
    difficulty: "Advanced",
    region: "Indian",
    rating: "4.9",
    reviews: "(520 review)",
    prepTime: "40 min",
    cookTime: "50 min",
    servings: "5 people",
    isExtended: false,
    ingredients: [
      "Basmati rice",
      "Chicken pieces",
      "Yogurt",
      "Biryani spices",
      "Onion",
      "Garlic",
      "Ginger",
      "Ghee"
    ],
    instructions: [
      "Marinate chicken with yogurt and spices.",
      "Cook rice until 70% done.",
      "Fry onions until golden.",
      "Layer rice and chicken.",
      "Cook on low heat for 30 minutes."
    ],
    chefTips: [ "Soak basmati rice 30 minutes for longer grains.",
  "Seal the pot tightly to trap steam (dum cooking).",
  "Fry onions until deep golden for authentic flavor."],
    nutrition: {
      calories: 50,
      protien: 60,
      fats: 15,
      fiber: 18,
      sodium: 30,
      carbohydrates:60
    },
    imgSource: "images/chicken-biryani-5.jpg"
  },
//meal 4//
  {
    name: "Beef Tacos",
    desc: "Mexican Beef Tacos",
    difficulty: "Easy",
    region: "Mexican",
    rating: "4.6",
    reviews: "(198 review)",
    prepTime: 15,
    cookTime: 20,
    servings: "4 people",
    isExtended: false,
    ingredients: [
      "Taco shells",
      "Ground beef",
      "Onion",
      "Garlic",
      "Taco seasoning",
      "Lettuce",
      "Cheddar cheese"
    ],
    instructions: [
      "Cook beef with onion and garlic.",
      "Add taco seasoning.",
      "Warm taco shells.",
      "Fill shells with beef and toppings."
    ],
    chefTips: ["Drain excess fat from beef to avoid soggy tacos.",
  "Warm taco shells just before serving.",
  "Add a squeeze of lime for freshness."],
    nutrition: {
      calories: 35,
      protien: 45,
      fats: 12,
      fiber: 10,
      sodium: 28,
      carbohydrates:52
    },
    imgSource:"images/ground-beef-tacos-recipe-1.jpg"
  },
//meal 5//
  {
    name: "Grilled Salmon",
    desc: "Healthy Grilled Salmon",
    difficulty: "Easy",
    region: "Nordic",
    rating: "4.8",
    reviews: "(276 review)",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    isExtended: false,
    ingredients: [
      "Salmon fillets",
      "Lemon",
      "Garlic",
      "Olive Oil",
      "Salt",
      "Black pepper"
    ],
    instructions: [
      "Preheat grill.",
      "Season salmon with oil, lemon, and spices.",
      "Grill salmon 5–7 minutes per side.",
      "Serve hot."
    ],
    chefTips: [ "Pat salmon dry before grilling for a better sear.",
  "Do not flip more than once to keep it tender.",
  "Cook skin-side down first for crispy skin."],
    nutrition: {
      calories: 30,
      protien: 65,
      fats: 20,
      fiber: 5,
      sodium: 15,
      carbohydrates:87
    },
    imgSource: "images/salmon.jpeg"
  },
  // meal 6
  {
    name: "Margherita Pizza",
    desc: "Classic Margherita Pizza",
    difficulty: "Easy",
    region: "Italian",
    rating: "4.5",
    reviews: "410",
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    isExtended: false,
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Mozzarella cheese",
      "Fresh basil",
      "Olive Oil",
      "Salt"
    ],
    instructions: [
      "Preheat oven to 220°C (425°F).",
      "Spread tomato sauce on dough.",
      "Add mozzarella cheese.",
      "Bake until crust is golden.",
      "Garnish with basil and olive oil."
    ],
    chefTips: ["Use a very hot oven for a crisp crust.",
  "Add basil after baking to preserve aroma.",
  "Avoid too much sauce to prevent soggy pizza."],
    nutrition: {
      calories: 38,
      protien: 42,
      fats: 14,
      fiber: 8,
      sodium: 22
    },
    imgSource: "images/pizza.webp"
  },
  // meal 7
  {
    name: "Pad Thai",
    desc: "Thai Noodles Pad Thai",
    difficulty: "Intermediate",
    region: "Thai",
    rating: "4.7",
    reviews: "365",
    prepTime: 25,
    cookTime: 20,
    servings: 3,
    isExtended: false,
    ingredients: [
      "Rice noodles",
      "Shrimp",
      "Eggs",
      "Bean sprouts",
      "Peanuts",
      "Pad Thai sauce",
      "Garlic",
      "Oil"
    ],
    instructions: [
      "Soak noodles until soft.",
      "Stir-fry shrimp with garlic.",
      "Add eggs and scramble.",
      "Add noodles and sauce.",
      "Top with peanuts and sprouts."
    ],
    chefTips: ["Prep all ingredients before cooking — it’s fast.",
  "Cook on high heat for authentic texture.",
  "Balance sweet, sour, and salty flavors carefully."
],
    nutrition: {
      calories: 44,
      protien: 48,
      fats: 16,
      fiber: 12,
      sodium: 26
    },
    imgSource: "images/Vegetarian-Pad-Thai-11.jpg"
  },
  // meal 8
  {
    name: "Falafel Wrap",
    desc: "Middle Eastern Falafel Wrap",
    difficulty: "Easy",
    region: "Middle Eastern",
    rating: "4.6",
    reviews: "289",
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    isExtended: false,
    ingredients: [
      "Falafel balls",
      "Flatbread",
      "Tahini sauce",
      "Lettuce",
      "Tomatoes",
      "Cucumber",
      "Olive Oil"
    ],
    instructions: [
      "Warm flatbread.",
      "Heat falafel balls.",
      "Add vegetables to bread.",
      "Drizzle tahini sauce.",
      "Wrap and serve."
    ],
    chefTips: ["Serve falafel hot for the best texture.",
  "Don’t overfill the wrap to avoid breaking.",
  "Add pickles for extra crunch and acidity."],
    nutrition: {
      calories: 32,
      protien: 40,
      fats: 12,
      fiber: 18,
      sodium: 20
    },
    imgSource: "images/flafel.jpeg"
  },
    //  meal 9
  {
    name: "Chicken Alfredo",
    desc: "Creamy Chicken Alfredo Pasta",
    difficulty: "Intermediate",
    region: "American",
    rating: "4.8",
    reviews: "332",
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    isExtended: false,
    ingredients: [
      "Fettuccine pasta",
      "Chicken breast",
      "Heavy cream",
      "Butter",
      "Parmesan cheese",
      "Garlic",
      "Black pepper"
    ],
    instructions: [
      "Cook pasta until al dente.",
      "Cook chicken until golden.",
      "Prepare cream sauce with butter and garlic.",
      "Combine pasta, chicken, and sauce.",
      "Top with parmesan cheese."
    ],
    chefTips: [ "Use low heat when adding cream to avoid curdling.",
  "Season pasta water generously with salt.",
  "Add pasta water to adjust sauce consistency."],
    nutrition: {
      calories: 52,
      protien: 60,
      fats: 22,
      fiber: 10,
      sodium: 35
    },
    imgSource: "images/alfredo(1).jpeg"
  }
];
var lastIndex=-1;
var MealInfo=document.getElementById("mealCard")
function anotherMeal(){
  var randomIndex= Math.floor(Math.random()* meals.length)
  while (lastIndex===randomIndex) {
    randomIndex= Math.floor(Math.random()* meals.length)
    
  }
  lastIndex=randomIndex;
  console.log(randomIndex);
  displayMeal(randomIndex)
  
}

function displayMeal(index){

  var meal=meals[index];
  // ingredients   
  var ingCartona="";
   for(var i=0;i<meal.ingredients.length ;i++){
ingCartona+= `<li data-index="${i+1}">
       - ${meal.ingredients[i]}
        </li>`
   }


  ingredients.innerHTML=ingCartona

  // instructions

  var instCartona =''
  for(var i=0; i<meal.instructions.length ;i++){
    instCartona+=`<li data-index="${i+1}" >
          - ${meal.instructions[i]}
        </li >`
  }
  instructions.innerHTML=instCartona

  // chef tips


  var tipsCartona =''
  for(var i=0; i<meal.chefTips.length ;i++){
    tipsCartona+=`<li class=" w-100">
            ${meal.chefTips[i]}
        </li >`
  }
  chefTips.innerHTML=tipsCartona
// clories
  calories.innerHTML=meal.nutrition.calories
  // carbohydrates
carbohydrates.innerHTML=meal.nutrition.carbohydrates
  // fiber
fiber.innerHTML=meal.nutrition.fiber
  // sodium
sodium.innerHTML=meal.nutrition.sodium
  // fats
fats.innerHTML=meal.nutrition.fats
  // protein
protien.innerHTML=meal.nutrition.protien

// diff
difficulty.innerHTML=meal.difficulty


region.innerHTML=meal.region
prepTime.innerHTML=meal.prepTime
cookTime.innerHTML=meal.cookTime
reviews.innerHTML=meal.reviews

servings.innerHTML=meal.servings

mealName.innerHTML=meal.name
img.setAttribute("src" , meal.imgSource);

var extendDiv = document.getElementById("extend");


var prep = parseInt(meal.prepTime);
var cook = parseInt(meal.cookTime);

if (prep + cook > 60) {
  extendDiv.classList.remove("d-none");
} else {
  extendDiv.classList.add("d-none");
}
}



// diff

