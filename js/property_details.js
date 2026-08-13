// ================================
// GET PROPERTY ID FROM URL
// ================================

const urlParams = new URLSearchParams(
    window.location.search
);

const propertyId =
    Number(urlParams.get("id"));


// ================================
// FIND PROPERTY
// ================================

const property =
    properties.find(
        item => item.id === propertyId
    );


// ================================
// CONTAINER
// ================================

const detailsContainer =
    document.getElementById("propertyDetails");


// ================================
// INVALID PROPERTY
// ================================

if (!property) {

    detailsContainer.innerHTML = `

        <div class="loading-state">

            <h2>
                Property not found
            </h2>

            <p>
                The property you're looking for
                doesn't exist.
            </p>

            <br>

            <a
                href="properties.html"
                class="primary-btn"
            >
                Browse Properties
            </a>

        </div>

    `;

}


// ================================
// DISPLAY PROPERTY
// ================================

else {

    detailsContainer.innerHTML = `

        <div class="details-layout">

            <!-- IMAGE -->

            <div class="details-image">

                <img
                    src="${property.image}"
                    alt="${property.name}"
                >

            </div>


            <!-- INFO -->

            <div class="details-info">

                ${property.featured
                    ? `
                        <span class="details-badge">
                            ⭐ Featured Property
                        </span>
                    `
                    : ""
                }


                <h1>
                    ${property.name}
                </h1>


                <p class="details-location">
                    📍 ${property.location}, ${property.city}
                </p>


                <div class="details-price">

                    ₹${property.price.toLocaleString("en-IN")}

                    <span>
                        / month
                    </span>

                </div>


                <!-- STATS -->

                <div class="details-stats">

                    <div class="detail-stat">

                        <strong>
                            ${property.beds}
                        </strong>

                        <span>
                            Bedrooms
                        </span>

                    </div>


                    <div class="detail-stat">

                        <strong>
                            ${property.baths}
                        </strong>

                        <span>
                            Bathrooms
                        </span>

                    </div>


                    <div class="detail-stat">

                        <strong>
                            ${property.area}
                        </strong>

                        <span>
                            Sq.ft
                        </span>

                    </div>

                </div>


                <!-- ACTIONS -->

                <div class="details-actions">

                    <button
                        class="details-favorite"
                        id="detailsFavorite"
                    >
                        ♡
                    </button>

                    <button
                        class="primary-btn details-contact"
                    >
                        Contact Owner
                    </button>

                </div>


                <!-- OWNER -->

                <div class="owner-card">

                    <div class="owner-info">

                        <div class="owner-avatar">
                            👤
                        </div>

                        <div>

                            <h3>
                                Arjun Kumar
                            </h3>

                            <p>
                                Property Owner
                            </p>

                        </div>

                    </div>

                    <span>
                        ✓ Verified
                    </span>

                </div>

            </div>

        </div>


        <!-- DESCRIPTION -->

        <div class="details-description">

            <h2>
                About this property
            </h2>

            <p>
                ${property.name} is a comfortable and
                well-maintained property located in
                ${property.location}, ${property.city}.
                It offers a convenient living experience
                with easy access to nearby essentials,
                transportation and everyday facilities.
            </p>

        </div>


        <!-- AMENITIES -->

        <div class="amenities-section">

            <h2>
                Amenities
            </h2>

            <div class="amenities-grid">

                <div class="amenity">
                    📶 High-Speed Wi-Fi
                </div>

                <div class="amenity">
                    🚗 Parking
                </div>

                <div class="amenity">
                    ❄️ Air Conditioning
                </div>

                <div class="amenity">
                    🛡️ 24/7 Security
                </div>

                <div class="amenity">
                    🚿 Hot Water
                </div>

                <div class="amenity">
                    🧺 Washing Machine
                </div>

                <div class="amenity">
                    ⚡ Power Backup
                </div>

                <div class="amenity">
                    🛗 Elevator
                </div>

            </div>

        </div>

    `;


    // ================================
    // FAVORITE
    // ================================

    const favoriteButton =
        document.getElementById("detailsFavorite");


    let favorites =
        JSON.parse(
            localStorage.getItem("rentmateFavorites")
        ) || [];


    function updateFavoriteButton() {

        if (favorites.includes(property.id)) {

            favoriteButton.textContent = "♥";
            favoriteButton.classList.add("liked");

        }

        else {

            favoriteButton.textContent = "♡";
            favoriteButton.classList.remove("liked");

        }

    }


    updateFavoriteButton();


    favoriteButton.addEventListener(
        "click",
        () => {

            if (favorites.includes(property.id)) {

                favorites =
                    favorites.filter(
                        id => id !== property.id
                    );

            }

            else {

                favorites.push(property.id);

            }


            localStorage.setItem(
                "rentmateFavorites",
                JSON.stringify(favorites)
            );


            updateFavoriteButton();

        }
    );

}