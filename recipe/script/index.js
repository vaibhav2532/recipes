const recipecontainer = document.querySelector("#displayrecepies");

async function getrecipe() {
    document.querySelector("#loading").style.display="block"
    const response = await fetch("https://dummyjson.com/recipes");
    const data = await response.json();
    generaterecipe(data.recipes);
    document.querySelector("#loading").style.display = "none"; 
    
}

function handelformsubmit(event) {
    event.preventDefault();
    getrecipe();
}

document.querySelector("#recipe").addEventListener("submit", handelformsubmit);

function generaterecipe(data) {
    recipecontainer.innerHTML = "";  

    const index = Math.floor(Math.random() * data.length);
    const recipe = data[index];

    
    const recipetitle = document.createElement("h1");
    recipetitle.innerText = recipe.name;
    recipetitle.classList.add("receipe-title");

    
    const receipeImage = document.createElement("img");
    receipeImage.src = recipe.image;
    receipeImage.alt = recipe.name;  
    receipeImage.classList.add("recipe-image");

    
    const ingredientHeading = document.createElement("h2");
    ingredientHeading.innerText = "Ingredients";  

    
    const ingredientlist = document.createElement("ul");
    recipe.ingredients.forEach(ingredient => {
        const ingredientItem = document.createElement("li");
        ingredientItem.innerText = ingredient;
        ingredientlist.append(ingredientItem);
    });

    
    const instructionHeading = document.createElement("h2");
    instructionHeading.innerText = "Instructions";  

    
    const instructionlist = document.createElement("ul");
    recipe.instructions.forEach(instruction => {
        const instructionItem = document.createElement("li");
        instructionItem.innerText = instruction;
        instructionlist.append(instructionItem);
    });

    
    recipecontainer.append(recipetitle);
    recipecontainer.append(receipeImage);
    recipecontainer.append(ingredientHeading);
    recipecontainer.append(ingredientlist);
    recipecontainer.append(instructionHeading);
    recipecontainer.append(instructionlist);
}
