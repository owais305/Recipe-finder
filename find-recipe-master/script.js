const input = document.getElementById("input");
const result = document.getElementById("result");
const button = document.getElementById("button");
const savedLink = document.getElementById("savedLink");

let savedRecipes = [];
let isShowingSaved = false;

// ================= SEARCH =================
button.addEventListener("click", () => {
    isShowingSaved = false;

    const searchValue = input.value.toLowerCase();

    fetch("http://localhost:3000/foods")
        .then(res => res.json())
        .then(data => {
            result.innerHTML = "";

            const filteredData = data.filter(food =>
                food.name.toLowerCase().includes(searchValue)
            );

            if (filteredData.length === 0) {
                result.innerHTML = "<p>No recipe found ❌</p>";
                return;
            }

            filteredData.forEach(food => {
                const div = document.createElement("div");
                div.classList.add("food-card");

                div.innerHTML = `
                    <img src="imgs/${food.image}" alt="${food.name}">
                    <h2>${food.name}</h2>
                    <p>Category: ${food.category}</p>
                    <p>Price: ₹${food.price}</p>
                    <p>Rating: ${food.rating}</p>
                    <button class="save-btn">SAVE</button>
                `;

                const saveBtn = div.querySelector(".save-btn");
                saveBtn.addEventListener("click", () => {
                    saveRecipe(food);
                });

                result.appendChild(div);
            });
        })
        .catch(() => {
            result.innerText = "Error: 404";
        });
});

// ================= SAVE FUNCTION =================
function saveRecipe(food) {
    const alreadySaved = savedRecipes.find(item => item.id === food.id);
    savedRecipes.push(food);
}

savedLink.addEventListener("click", (e) => {
    e.preventDefault();
    isShowingSaved = true;
    showSavedRecipes();
});

function showSavedRecipes() {
    result.innerHTML = "";

    if (savedRecipes.length === 0) {
        result.innerHTML = "<p>No saved recipes ❌</p>";
        return;
    }

    savedRecipes.forEach(food => {
        const div = document.createElement("div");
        div.classList.add("food-card");

        div.innerHTML = `
            <img src="imgs/${food.image}" alt="${food.name}">
            <h2>${food.name}</h2>
            <p>Category: ${food.category}</p>
            <p>Price: ₹${food.price}</p>
            <p>Rating: ${food.rating}</p>
        `;

        result.appendChild(div);
    });
}








