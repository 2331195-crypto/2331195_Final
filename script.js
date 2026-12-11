var allMealsData = [];
var currentLimit = 0;

function searchMeal() {
    var typedText = document.getElementById("searchInput").value.trim();
    var limitValue = parseInt(document.getElementById("limitInput").value);
    var mealContainer = document.getElementById("showMeals");
    var showAllBtn = document.getElementById("showAllBtn");
    var statusText = document.getElementById("statusText");

    // Instruction 6: Erase previous results & scroll to top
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

    // Instruction 2 & 3: Replace typedtext with actual typed word(s)
    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(typedText);

    fetch(web)
        .then(response => response.json())
        .then(data => moreSteps(data));
}