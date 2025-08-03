const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipeCloseBtn = document.querySelector('.recipe-close-btn');
const recipeDetailsContent = document.querySelector('.recipe-details-content');

// Function to get receipe 
const fetchRecipes = async (query) => {
    recipeContainer.innerHTML = "<h2>Fetching recipes...</h2>"; // isse pehle se jo bhi content hoga wo clear ho jayega aur fetching recipes likh dega

    try {
        
   
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`); // promise
        const response = await data.json(); //ess promise ko json me convert krr dega

        recipeContainer.innerHTML = ''; // isse jo bhi pehle se content hoga wo clear ho jayega
         // CHECK FOR NO RECIPES FOUND
        if (!response.meals) {
            recipeContainer.innerHTML = "<h2>No recipes found. Try a different search term.</h2>";
            return;
        }



        response.meals.forEach(meal => {
            const recipeDiv = document.createElement('div');  // html element ko create krr dega
            recipeDiv.classList.add('recipe'); // usme class add krr dega
            recipeDiv.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3> 
                <p><span>${meal.strArea}</span> Dish</p> 
                <p> Belongs to <span>${meal.strCategory}</span> Category</p> 


            `
            const button = document.createElement('button'); // button create krr dega
            button.textContent = 'View Recipe'; // button me text add krr dega
            recipeDiv.appendChild(button); // button ko div me append krr dega

            // Adding event listener to the button
            button.addEventListener('click', () => {
                openRecipePopup(meal); // button click hone par openRecipePopup function ko call krr dega
                
            });




            recipeContainer.appendChild(recipeDiv); // usme jo bhi div create kiya h usko append krr dega
                

        });
    } catch (error) {
        recipeContainer.innerHTML = "<h2>Error in Fetching recipes...</h2>";
    }
    
}

// Function to fetch ingredients and measurements
const fetchIngredients = (meal) => {
    let ingredientsList= '';
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        if (ingredient) {
            const measure = meal[`strMeasure${i}`];
            ingredientsList += `<li>${measure} ${ingredient}</li>`
        } else {
            break; 
        }
    }
    return ingredientsList; // ingredientsList ko return krr dega
}                

// Function to close the recipe popup
const openRecipePopup = (meal) => {
    recipeDetailsContent.innerHTML = `
        <h2 class="recipeName">${meal.strMeal}</h2>
        <h3>Ingredients: </h3>
        <ul class="ingredientList">${fetchIngredients(meal)}</ul>
        <div class="recipeInstructions"> 
            <h3>Instructions:</h3>
            <p >${meal.strInstructions}</p>
        </div>

            
    `
   

    // ✅ Show the popup
    recipeDetailsContent.parentElement.style.display = 'block';
};  

recipeCloseBtn.addEventListener('click', () => {
    recipeDetailsContent.parentElement.style.display = 'none'; // popup ko close krr dega
});
   

searchBtn.addEventListener('click' , (e)=> {
    e.preventDefault();
    const searchInput = searchBox.value.trim(); // lading spqace ko trim krr dega 
    if (!searchInput) { 
        recipeContainer.innerHTML = "<h2>Type the meal in the Search Box</h2>"; // agar search input empty hai to ye message show krr dega
        return; // function ko yahi par rok dega
    }
    fetchRecipes(searchInput);
    // console.log("Btn");
});



