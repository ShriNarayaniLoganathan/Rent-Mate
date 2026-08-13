// ================================
// USER
// ================================

const userEmail =
    localStorage.getItem("rentmateUser");

const userName =
    document.getElementById("userName");

if (userEmail) {

    const name =
        userEmail
            .split("@")[0]
            .replace(/[._-]/g, " ");

    userName.textContent =
        name.charAt(0).toUpperCase() +
        name.slice(1);

}


// ================================
// SAVED PROPERTIES
// ================================

const savedContainer =
    document.getElementById("savedProperties");

const savedCount =
    document.getElementById("savedCount");


const favorites =
    JSON.parse(
        localStorage.getItem("rentmateFavorites")
    ) || [];


savedCount.textContent =
    favorites.length;


// ================================
// DISPLAY SAVED PROPERTIES
// ================================

function displaySavedProperties() {

    if (favorites.length === 0) {

        savedContainer.innerHTML = `

            <div class="empty-dashboard">

                <div>
                    🏠
                </div>

                <h3>
                    No saved properties yet
                </h3>

                <p>
                    Save properties you like
                    and they'll appear here.
                </p>

                <a
                    href="properties.html"
                    class="secondary-btn"
                >
                    Explore Properties
                </a>

            </div>

        `;

        return;
    }


    const savedProperties =
        properties.filter(
            property =>
                favorites.includes(property.id)
        );


    savedContainer.innerHTML = "";


    savedProperties.forEach(property => {

        const card =
            document.createElement("div");

        card.className =
            "saved-property";


        card.innerHTML = `

            <img
                src="${property.image}"
                alt="${property.name}"
            >


            <div class="saved-property-info">

                <h3>
                    ${property.name}
                </h3>

                <p>
                    📍 ${property.city}
                </p>

                <strong>
                    ₹${property.price.toLocaleString("en-IN")}
                    <small>/month</small>
                </strong>

            </div>


            <a
                href="property_details.html?id=${property.id}"
                class="saved-view-btn"
            >
                View →
            </a>

        `;


        savedContainer.appendChild(card);

    });

}


// ================================
// LOGOUT
// ================================

const logoutBtn =
    document.getElementById("logoutBtn");

logoutBtn.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "rentmateUser"
        );

        window.location.href =
            "index.html";

    }
);

// =====================================
// CONNECTION REQUESTS
// =====================================

function displayConnectionRequests() {

    const requestList =
        document.getElementById("requestList");

    const requestCount =
        document.getElementById("requestCount");

    const noRequests =
        document.getElementById("noRequests");


    if (!requestList) return;


    const requests =
        JSON.parse(
            localStorage.getItem("rentmateRequests")
        ) || [];


    requestList.innerHTML = "";


    if (requests.length === 0) {

        requestCount.textContent =
            "0 requests";

        noRequests.style.display =
            "block";

        return;
    }


    noRequests.style.display =
        "none";


    requestCount.textContent =
        `${requests.length} requests`;


    requests.forEach(request => {

        const card =
            document.createElement("div");

        card.className =
            "request-card";


        card.innerHTML = `

            <div class="request-avatar">
                👤
            </div>

            <div class="request-info">

                <h3>
                    ${request.roommate}
                </h3>

                <p>
                    "${request.message}"
                </p>

                <small>
                    Sent on ${request.date}
                </small>

            </div>

            <span class="request-status">
                Sent
            </span>

        `;


        requestList.appendChild(card);

    });

}


displayConnectionRequests();


// ================================
// INITIAL LOAD
// ================================

displaySavedProperties();
// =====================================
// PROFILE
// =====================================

const profileData = JSON.parse(
    localStorage.getItem("rentmateProfile")
) || {
    name: "Shrii",
    email: "shrii@example.com",
    city: "Coimbatore",
    budget: 15000,
    lifestyle: "Balanced"
};


function displayProfile() {

    document.getElementById("profileName").textContent =
        profileData.name;

    document.getElementById("profileEmail").textContent =
        profileData.email;

    document.getElementById("profileCity").textContent =
        `📍 ${profileData.city}`;

    document.getElementById("profileBudget").textContent =
        `💰 ₹${Number(profileData.budget).toLocaleString("en-IN")}`;

    document.getElementById("profileLifestyle").textContent =
        `🌿 ${profileData.lifestyle}`;
}


displayProfile();

// =====================================
// EDIT PROFILE
// =====================================

const editProfileBtn =
    document.getElementById("editProfileBtn");

const profileModal =
    document.getElementById("profileModal");

const closeProfileModal =
    document.getElementById("closeProfileModal");

const saveProfileBtn =
    document.getElementById("saveProfileBtn");

const profileNameInput =
    document.getElementById("profileNameInput");

const profileEmailInput =
    document.getElementById("profileEmailInput");

const profileCityInput =
    document.getElementById("profileCityInput");

const profileBudgetInput =
    document.getElementById("profileBudgetInput");

const profileLifestyleInput =
    document.getElementById("profileLifestyleInput");

const dashboardUserName =
    document.getElementById("dashboardUserName");


// =====================================
// OPEN PROFILE MODAL
// =====================================

editProfileBtn.addEventListener(
    "click",
    () => {

        const profile =
            JSON.parse(
                localStorage.getItem(
                    "rentmateProfile"
                )
            ) || {

                name: "Shrinarayanibabu",

                email: "",

                city: "Coimbatore",

                budget: 15000,

                lifestyle: "Balanced"

            };


        profileNameInput.value =
            profile.name;

        profileEmailInput.value =
            profile.email;

        profileCityInput.value =
            profile.city;

        profileBudgetInput.value =
            profile.budget;

        profileLifestyleInput.value =
            profile.lifestyle;


        profileModal.classList.add("show");

    }
);


// =====================================
// CLOSE MODAL
// =====================================

closeProfileModal.addEventListener(
    "click",
    () => {

        profileModal.classList.remove("show");

    }
);


// =====================================
// CLICK OUTSIDE
// =====================================

profileModal.addEventListener(
    "click",
    (event) => {

        if (event.target === profileModal) {

            profileModal.classList.remove("show");

        }

    }
);


// =====================================
// SAVE PROFILE
// =====================================

saveProfileBtn.addEventListener(
    "click",
    () => {

        const name =
            profileNameInput.value.trim();

        const email =
            profileEmailInput.value.trim();

        const city =
            profileCityInput.value;

        const budget =
            profileBudgetInput.value;

        const lifestyle =
            profileLifestyleInput.value;


        if (name === "") {

            profileNameInput.focus();

            return;

        }


        const profile = {

            name: name,

            email: email,

            city: city,

            budget: budget,

            lifestyle: lifestyle

        };


        localStorage.setItem(
            "rentmateProfile",
            JSON.stringify(profile)
        );


        // Update dashboard immediately

        dashboardUserName.textContent =
            name;


        profileModal.classList.remove(
            "show"
        );

    }
);