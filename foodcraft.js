// Sample recipes without images
const recipes = [
  {
    name: "Tomato Pasta",
    ingredients: ["tomato", "pasta", "cheese"],
    description: "A simple pasta with tomato sauce and melted cheese."
  },
  {
    name: "Cheese Omelette",
    ingredients: ["egg", "cheese", "butter"],
    description: "Fluffy omelette filled with gooey cheese."
  },
  {
    name: "Veg Sandwich",
    ingredients: ["bread", "tomato", "lettuce", "cheese"],
    description: "Fresh sandwich with veggies and cheese."
  },
  {
    name: "French Fries",
    ingredients: ["potato", "oil"],
    description: "Crispy French Fries."
  },
  {
    name: "Curd Rice",
    ingredients: ["curd", "rice", "salt"],
    description: "Tasty Curd Rice."
  },
  {
    name: "Bread Omblet Cheese",
    ingredients: ["bread", "egg", "cheese"],
    description: "Cheesey Bread Omblet."
  }
];

// Handle form submission
document.getElementById("ingredientForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const input = document.getElementById("ingredients").value.toLowerCase();
  const userIngredients = input.split(",").map(item => item.trim());

  const resultsDiv = document.getElementById("recipeResults");
  resultsDiv.innerHTML = "";

  if (input.trim() === "") {
    resultsDiv.innerHTML = "<p class='text-red-500'>Please enter at least one ingredient.</p>";
    return;
  }

  const matchedRecipes = recipes.filter(recipe => {
    return recipe.ingredients.some(ingredient => userIngredients.includes(ingredient));
  });

  if (matchedRecipes.length === 0) {
    resultsDiv.innerHTML = "<p class='text-red-500'>No matching recipes found.</p>";
  } else {
    matchedRecipes.forEach(recipe => {
      resultsDiv.innerHTML += `
        <div class="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h2 class="text-xl font-bold mb-2">${recipe.name}</h2>
          <p>${recipe.description}</p>
        </div>
      `;
    });
  }
});

// ✅ Dark mode toggle — applies 'dark' class to <html>
document.getElementById("themeToggle").addEventListener("click", function() {
  document.documentElement.classList.toggle("dark");
});