var allMealsData = [];
var currentLimit = 0;

function searchMeal() {
    var typedText = document.getElementById("searchInput").value.trim();
    var limitValue = parseInt(document.getElementById("limitInput").value);
    var mealContainer = document.getElementById("showMeals");
    var showAllBtn = document.getElementById("showAllBtn");
    var statusText = document.getElementById("statusText");

    
    mealContainer.textContent = "";
    allMealsData = [];
    showAllBtn.classList.add("d-none");
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (typedText === "" || isNaN(limitValue) || limitValue < 1) {
        statusText.textContent = "Please enter a meal name and valid number";
        return;
    }

    currentLimit = limitValue;
    statusText.textContent = "Searching...";

    
    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(typedText);

    fetch(web)
        .then(response => response.json())
        .then(data => moreSteps(data));
}
function moreSteps(data) {
    var mealContainer = document.getElementById("showMeals");
    var showAllBtn = document.getElementById("showAllBtn");
    var statusText = document.getElementById("statusText");

    mealContainer.textContent = "";

    if (!data.meals) {
        statusText.textContent = "No meals found!";
        mealContainer.innerHTML = `<div class="col-12 text-center text-danger fw-bold">No meals found. Try another search!</div>`;
        return;
    }

    allMealsData = data.meals;

    
    var totalToShow = Math.min(currentLimit, allMealsData.length);
    statusText.textContent = "Showing " + totalToShow + " of " + allMealsData.length + " meals";

    renderCards(0, totalToShow);

    
    if (allMealsData.length > currentLimit) {
        showAllBtn.classList.remove("d-none");
    }
}
function renderCards(startIndex, endIndex) {
    var mealContainer = document.getElementById("showMeals");

    for (var a = startIndex + 1; a <= endIndex; a++) {
        var meal = allMealsData[a - 1];

        var colDiv = document.createElement("div");
        colDiv.classList.add("col");

        var newDiv = document.createElement("div");
        newDiv.classList.add("format");

        newDiv.innerHTML = `
            <div><img src="${meal.strMealThumb}" alt="${meal.strMeal}"></div>
            <div class="meal-details">
                <span class="meal-id">Meal ID: ${meal.idMeal}</span>
                <div>Meal Name: <b>${meal.strMeal}</b></div>
                <div>Meal Title: <b>${meal.strMeal}</b> (${meal.strCategory} - ${meal.strArea})</div>
                <div class="mt-2 fw-bold text-success">Cooking Instructions:</div>
                <div class="meal-instructions">${meal.strInstructions}</div>
            </div>
        `;

        colDiv.appendChild(newDiv);
        mealContainer.appendChild(colDiv);
    }
}
function showAllMeals() {
    var showAllBtn = document.getElementById("showAllBtn");
    var statusText = document.getElementById("statusText");

    renderCards(currentLimit, allMealsData.length);

    statusText.textContent = "Showing all " + allMealsData.length + " of " + allMealsData.length + " meals";
    showAllBtn.classList.add("d-none");
}
document.getElementById("searchInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchMeal();
    }
});