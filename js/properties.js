const propertyGrid = document.getElementById("propertyGrid");
const propertyCount = document.getElementById("propertyCount");
const noResults = document.getElementById("noResults");

const searchInput = document.getElementById("propertySearch");
const locationFilter = document.getElementById("locationFilter");
const typeFilter = document.getElementById("typeFilter");
const budgetFilter = document.getElementById("budgetFilter");
const sortFilter = document.getElementById("sortFilter");


// ================================
// GET FAVORITES
// ================================

function getFavorites() {

    return JSON.parse(
        localStorage.getItem("rentmateFavorites")
    ) || [];

}


// ================================
// DISPLAY PROPERTIES
// ================================

function displayProperties(propertyList) {

    propertyGrid.innerHTML = "";

    if (propertyList.length === 0) {

        noResults.style.display = "block";
        propertyCount.textContent = "0 properties found";

        return;
    }

    noResults.style.display = "none";

    propertyCount.textContent =
        `Showing ${propertyList.length} properties`;

    const favorites = getFavorites();


    propertyList.forEach(property => {

        const card = document.createElement("article");

        card.className = "property-card";


        const isFavorite =
            favorites.includes(property.id);


        card.innerHTML = `

            <div class="property-image">

                <img
                    src="${property.image}"
                    alt="${property.name}"
                >

                <button
                    class="favorite-btn ${isFavorite ? "liked" : ""}"
                    onclick="toggleFavorite(${property.id})"
                    id="favorite-${property.id}"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>


                ${property.featured
                    ? `<span class="property-tag">Featured</span>`
                    : ""
                }

            </div>


            <div class="property-info">

                <div class="property-title">

                    <h3>
                        ${property.name}
                    </h3>

                    <span class="rating">
                        ⭐ ${property.rating}
                    </span>

                </div>


                <p class="location">
                    📍 ${property.location}, ${property.city}
                </p>


                <div class="property-details">

                    <span>
                        🛏️ ${property.beds} Beds
                    </span>

                    <span>
                        🚿 ${property.baths} Baths
                    </span>

                    <span>
                        📐 ${property.area} sq.ft
                    </span>

                </div>


                <div class="property-bottom">

                    <strong>
                        ₹${property.price.toLocaleString("en-IN")}
                        <small>/month</small>
                    </strong>

                    <a
                        href="property_details.html?id=${property.id}"
                    >
                        View →
                    </a>

                </div>

            </div>
        `;


        propertyGrid.appendChild(card);

    });

}


// ================================
// FILTER PROPERTIES
// ================================

function filterProperties() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const locationValue =
        locationFilter.value;

    const typeValue =
        typeFilter.value;

    const budgetValue =
        budgetFilter.value;


    let filtered = properties.filter(property => {

        const matchesSearch =
            property.name.toLowerCase().includes(searchValue) ||
            property.location.toLowerCase().includes(searchValue) ||
            property.city.toLowerCase().includes(searchValue);


        const matchesLocation =
            locationValue === "all" ||
            property.location.toLowerCase() === locationValue;


        const matchesType =
            typeValue === "all" ||
            property.type === typeValue;


        const matchesBudget =
            budgetValue === "all" ||
            property.price <= Number(budgetValue);


        return (
            matchesSearch &&
            matchesLocation &&
            matchesType &&
            matchesBudget
        );

    });


    // ================================
    // SORT
    // ================================

    const sortValue = sortFilter.value;


    if (sortValue === "low") {

        filtered.sort(
            (a, b) => a.price - b.price
        );

    }

    else if (sortValue === "high") {

        filtered.sort(
            (a, b) => b.price - a.price
        );

    }

    else if (sortValue === "rating") {

        filtered.sort(
            (a, b) => b.rating - a.rating
        );

    }


    displayProperties(filtered);

}


// ================================
// FAVORITE
// ================================

function toggleFavorite(id) {

    let favorites = getFavorites();


    const button =
        document.getElementById(`favorite-${id}`);


    if (favorites.includes(id)) {

        // Remove favorite

        favorites = favorites.filter(
            favoriteId => favoriteId !== id
        );


        button.textContent = "♡";

        button.classList.remove("liked");

    }

    else {

        // Add favorite

        favorites.push(id);


        button.textContent = "♥";

        button.classList.add("liked");

    }


    localStorage.setItem(
        "rentmateFavorites",
        JSON.stringify(favorites)
    );

}


// ================================
// EVENT LISTENERS
// ================================

searchInput.addEventListener(
    "input",
    filterProperties
);

locationFilter.addEventListener(
    "change",
    filterProperties
);

typeFilter.addEventListener(
    "change",
    filterProperties
);

budgetFilter.addEventListener(
    "change",
    filterProperties
);

sortFilter.addEventListener(
    "change",
    filterProperties
);


// ================================
// INITIAL LOAD
// ================================

displayProperties(properties);