const searchBtn = document.getElementById('search-btn');
const recipeList = document.getElementById('recipe-list');
const modal = document.getElementById('recipe-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-btn');

// Event Listeners
searchBtn.addEventListener('click', getRecipes);
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target == modal) modal.style.display = 'none';
});

async function getRecipes() {
    const searchInput = document.getElementById('ingredient-input').value.trim();
    
    if (!searchInput) return;

    // Show loading state
    recipeList.innerHTML = `<p>Loading recipes...</p>`;

    try {
        // Using TheMealDB API (Filter by main ingredient)
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchInput}`);
        const data = await response.json();

        if (data.meals) {
            displayRecipes(data.meals);
        } else {
            recipeList.innerHTML = `<p>No recipes found for "${searchInput}"</p>`;
        }
    } catch (error) {
        console.error('Error:', error);
        recipeList.innerHTML = `<p>Failed to fetch data.</p>`;
    }
}

function displayRecipes(meals) {
    recipeList.innerHTML = ""; // Clear previous results

    meals.forEach(meal => {
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe-card');
        
        // We add a data-attribute to store the ID for the click event later
        recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <button onclick="getRecipeDetails('${meal.idMeal}')">View Recipe</button>
        `;
        
        recipeList.appendChild(recipeDiv);
    });
}

async function getRecipeDetails(id) {
    try {
        // Fetch details by ID
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await response.json();
        const meal = data.meals[0];

        // Format content for the modal
        let htmlContent = `
            <h2>${meal.strMeal}</h2>
            <p><strong>Category:</strong> ${meal.strCategory}</p>
            <p><strong>Instructions:</strong></p>
            <p>${meal.strInstructions}</p>
            <img src="${meal.strMealThumb}" style="width:100%; border-radius:8px; margin-top:10px;">
        `;
        
        modalBody.innerHTML = htmlContent;
        modal.style.display = "block"; // Show the modal

    } catch (error) {
        console.error('Error fetching details:', error);
    }
}

