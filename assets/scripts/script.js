let createForm = document.querySelector("#createForm");
let searchForm = document.querySelector("#searchForm");
let ingredientsList = document.querySelector("#ingredientsList");
let addIngredient = document.querySelector("#addIngredient");
let instructionsList = document.querySelector("#instructionsList");
let addInstruction = document.querySelector("#addInstruction");
let searchResults = document.querySelector("#searchResults");

addIngredient.addEventListener("click", (e) => {
    e.preventDefault();
    let input = document.createElement("input");
    input.setAttribute("type", "ingredients");
    input.setAttribute("name", "ingredients");
    input.setAttribute("id", "ingredients");
    ingredientsList.appendChild(input);
});

addInstruction.addEventListener("click", (e) => {
    e.preventDefault();
    let input = document.createElement("input");
    input.setAttribute("type", "instructions");
    input.setAttribute("name", "instructions");
    input.setAttribute("id", "instructions");
    instructionsList.appendChild(input);
});

createForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const createFormData = new FormData(e.target);
    await createRecipe(createFormData.get("title"), createFormData.getAll("ingredients"),
        createFormData.getAll("instructions"), createFormData.get("preparationTime"), createFormData.get("cookingTime"),
        createFormData.get("level"), createFormData.get("type"));
});

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const searchFormData = new FormData(e.target);
    let url = "http://localhost:8000/recipes?"
    if (searchFormData.get("title")) {
        url += `title=${searchFormData.get("title")}`;
    }
    if (searchFormData.get("ingredients")) {
        if (url !== "http://localhost:8000/recipes?") {
            url += `&ingredients=${searchFormData.get("ingredients")}`
        } else {
            url += `ingredients=${searchFormData.get("ingredients")}`
        }
    }
    if (searchFormData.get("type")) {
        if (url !== "http://localhost:8000/recipes?") {
            url += `&type=${searchFormData.get("type")}`
        } else {
            url += `type=${searchFormData.get("type")}`
        }
    }
    const recipesList = await getRecipes(url, searchFormData.get("title"), searchFormData.get("ingredients"), searchFormData.get("type"));
    console.log(recipesList);
    displayRecipes(recipesList);
});



async function createRecipe(title, ingredients, instructions, preparationTime, cookingTime, level, type) {
    const response = await fetch("http://localhost:8000/recipes", {
        method: "POST",
        body: JSON.stringify({ title, ingredients, instructions, preparationTime, cookingTime, level, type }),
        headers: {
            "Content-type": "application/json"
        }
    });
    return response;
};

async function getRecipes(url) {
    const response = await fetch(url, {
        method: "GET",
        headers: {
            "Content-type": "application/json"
        }
    });
    const recipesList = await response.json();
    return recipesList;
};

function displayRecipes(recipesList) {
    searchResults.replaceChildren();
    let title = document.createElement("h3");
    title.textContent = "Résultats de la recherche";
    searchResults.appendChild(title);
    let paragraph;
    let button;
    recipesList.forEach(recipe => {
        paragraph = document.createElement("p");
        paragraph.textContent = recipe.title;
        button = document.createElement("button");
        button.textContent = "Détails";
        button.addEventListener("click", (e) => {
            e.preventDefault();
            displayRecipeDetails(recipe._id);
        })
        paragraph.appendChild(button);
        searchResults.appendChild(paragraph);
    });
};

async function displayRecipeDetails(_id) {
    const response = await fetch(`http://localhost:8000/recipes?id=${_id}`, {
        method: "GET",
        headers: {
            "Content-type": "application/json"
        }
    });
    const recipe = await response.json();
    console.log(recipe);
    return recipe;
}