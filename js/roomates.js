// =====================================
// RENTMATE - ROOMMATE MATCHING
// =====================================

const roommates = [

    {
        id: 1,
        name: "Arjun",
        age: 24,
        city: "Coimbatore",
        budget: 10000,
        lifestyle: "balanced",
        cleanliness: "high",
        food: "both",
        smoking: "no",
        image: "assets/images/roommate01.png"
    },

    {
        id: 2,
        name: "Rashika",
        age: 23,
        city: "Bangalore",
        budget: 15000,
        lifestyle: "social",
        cleanliness: "medium",
        food: "nonveg",
        smoking: "no",
        image: "assets/images/roommate02.png"
    },

    {
        id: 3,
        name: "Kavin",
        age: 25,
        city: "Chennai",
        budget: 12000,
        lifestyle: "quiet",
        cleanliness: "high",
        food: "veg",
        smoking: "no",
        image: "assets/images/roommate03.png"
    },

    {
        id: 4,
        name: "Vishali",
        age: 24,
        city: "Coimbatore",
        budget: 14000,
        lifestyle: "balanced",
        cleanliness: "medium",
        food: "nonveg",
        smoking: "no",
        image: "assets/images/roommate04.png"
    },

    {
        id: 5,
        name: "Adithya",
        age: 26,
        city: "Bangalore",
        budget: 18000,
        lifestyle: "social",
        cleanliness: "high",
        food: "both",
        smoking: "yes",
        image: "assets/images/roommate05.png"
    },

    {
        id: 6,
        name: "Sanjay",
        age: 23,
        city: "Chennai",
        budget: 9000,
        lifestyle: "quiet",
        cleanliness: "high",
        food: "veg",
        smoking: "no",
        image: "assets/images/roommate06.png"
    }

];


// =====================================
// ELEMENTS
// =====================================

const findMatchesBtn =
    document.getElementById("findMatchesBtn");

const roommateGrid =
    document.getElementById("roommateGrid");

const matchCount =
    document.getElementById("matchCount");




// =====================================
// FIND MATCHES
// =====================================

findMatchesBtn.addEventListener(
    "click",
    findMatches
);


function findMatches() {

    const city =
        document.getElementById("cityPreference").value;

    const budget =
        document.getElementById("budgetPreference").value;

    const lifestyle =
        document.getElementById("lifestylePreference").value;

    const cleanliness =
        document.getElementById("cleanlinessPreference").value;

    const food =
        document.getElementById("foodPreference").value;

    const smoking =
        document.getElementById("smokingPreference").value;


    // Calculate compatibility score

    const matches = roommates.map(roommate => {

        let score = 0;


        // City - 20 points

        if (
            city === "all" ||
            roommate.city === city
        ) {
            score += 20;
        }


        // Budget - 20 points

        if (
            budget === "all" ||
            roommate.budget <= Number(budget)
        ) {
            score += 20;
        }


        // Lifestyle - 15 points

        if (
            lifestyle === "all" ||
            roommate.lifestyle === lifestyle
        ) {
            score += 15;
        }


        // Cleanliness - 15 points

        if (
            cleanliness === "all" ||
            roommate.cleanliness === cleanliness
        ) {
            score += 15;
        }


        // Food - 15 points

        if (
            food === "all" ||
            roommate.food === food ||
            roommate.food === "both"
        ) {
            score += 15;
        }


        // Smoking - 15 points

        if (
            smoking === "all" ||
            roommate.smoking === smoking
        ) {
            score += 15;
        }


        return {
            ...roommate,
            score: score
        };

    });


    // Highest compatibility first

    matches.sort(
        (a, b) => b.score - a.score
    );


    displayMatches(matches);
}


// =====================================
// DISPLAY MATCHES
// =====================================

function displayMatches(matches) {

    roommateGrid.innerHTML = "";

    matchCount.textContent =
        `${matches.length} matches`;


    matches.forEach(roommate => {

        const card =
            document.createElement("article");

        card.className =
            "roommate-card";


        card.innerHTML = `

            <div class="roommate-image">

                <img
                    src="${roommate.image}"
                    alt="${roommate.name}"
                >

                <span class="match-score">
                    ${roommate.score}% Match
                </span>

            </div>


            <div class="roommate-info">

                <div class="roommate-title">

                    <h3>
                        ${roommate.name}
                    </h3>

                    <span>
                        ${roommate.age}
                    </span>

                </div>


                <p class="roommate-location">
                    📍 ${roommate.city}
                </p>


                <div class="roommate-tags">

                    <span>
                        ${roommate.lifestyle}
                    </span>

                    <span>
                        ${roommate.food}
                    </span>

                    <span>
                        ${roommate.cleanliness}
                    </span>

                </div>


                <div class="roommate-bottom">

                    <strong>
                        ₹${roommate.budget.toLocaleString("en-IN")}
                        <small>/month</small>
                    </strong>

                    <button
                        class="connect-btn"
                        onclick="connectRoommate('${roommate.name}')"
                    >
                        Connect
                    </button>

                </div>

            </div>

        `;

        roommateGrid.appendChild(card);

    });

}


// =====================================
// CONNECTION MODAL
// =====================================

const connectionModal =
    document.getElementById("connectionModal");

const closeModal =
    document.getElementById("closeModal");

const modalRoommateName =
    document.getElementById("modalRoommateName");

const connectionMessage =
    document.getElementById("connectionMessage");

const sendRequestBtn =
    document.getElementById("sendRequestBtn");

const requestSuccess =
    document.getElementById("requestSuccess");

let selectedRoommate = "";


// =====================================
// OPEN MODAL
// =====================================

function connectRoommate(name) {

    selectedRoommate = name;

    modalRoommateName.textContent = name;

    connectionMessage.value = "";

    requestSuccess.style.display = "none";

    sendRequestBtn.style.display = "block";

    connectionModal.classList.add("show");
}


// =====================================
// CLOSE MODAL
// =====================================

closeModal.addEventListener(
    "click",
    () => {

        connectionModal.classList.remove("show");

    }
);


// =====================================
// CLICK OUTSIDE MODAL
// =====================================

connectionModal.addEventListener(
    "click",
    (event) => {

        if (event.target === connectionModal) {

            connectionModal.classList.remove("show");

        }

    }
);
// =====================================
// SEND REQUEST - BACKEND
// =====================================

sendRequestBtn.addEventListener("click", async () => {

    const message = connectionMessage.value.trim();

    // Message required
    if (message === "") {
        connectionMessage.focus();
        return;
    }

    // Current user
    const sender =
        localStorage.getItem("currentUser") ||
        localStorage.getItem("currentProfile") ||
        "Shrii";

    try {

        const response = await fetch(
            "http://localhost:5000/api/requests",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    sender: sender,
                    receiver: selectedRoommate,
                    message: message
                })
            }
        );


        const data = await response.json();


        // Backend error
        if (!response.ok) {

            alert(data.message);

            return;
        }


        // Success
        sendRequestBtn.style.display = "none";

        requestSuccess.style.display = "block";


        // Refresh sent requests
        displaySentRequests();


        // Close modal
        setTimeout(() => {

            connectionModal.classList.remove("show");

        }, 1800);


    } catch (error) {

        console.error(
            "Backend Error:",
            error
        );

        alert(
            "Unable to connect to RentMate server. Make sure backend is running."
        );

    }

});

// =====================================
// SENT REQUESTS
// =====================================

const sentRequestsList =
    document.getElementById("sentRequestsList");

const sentRequestCount =
    document.getElementById("sentRequestCount");


async function displaySentRequests() {

    const sender =
        localStorage.getItem("currentUser") ||
        localStorage.getItem("currentProfile") ||
        "Shrii";


    try {

        const response = await fetch(
            `http://localhost:5000/api/requests/sent/${encodeURIComponent(sender)}`
        );


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.message || "Unable to load requests"
            );

        }


        const requests = data.requests || [];


        sentRequestsList.innerHTML = "";

        sentRequestCount.textContent =
            `${requests.length} sent`;


        // No requests
        if (requests.length === 0) {

            sentRequestsList.innerHTML = `

                <div class="no-sent-requests">

                    <div>📤</div>

                    <h3>
                        No sent requests
                    </h3>

                    <p>
                        Connect with a roommate to send a request.
                    </p>

                </div>

            `;

            return;
        }


        // Display requests
        requests.forEach(request => {

            const requestCard =
                document.createElement("div");


            requestCard.className =
                "sent-request-card";


            let statusText =
                "Pending";


            if (request.status === "accepted") {

                statusText =
                    "Accepted";

            }


            if (request.status === "rejected") {

                statusText =
                    "Rejected";

            }


            requestCard.innerHTML = `

                <div class="sent-request-info">

                    <h3>
                        ${request.receiver}
                    </h3>

                    <p>
                        "${request.message}"
                    </p>

                    <small>
                        Sent on
                        ${new Date(
                            request.createdAt
                        ).toLocaleDateString()}
                    </small>

                </div>


                <div class="sent-request-actions">

                    <span class="request-status">
                        ${statusText}
                    </span>

                </div>

            `;


            sentRequestsList.appendChild(
                requestCard
            );

        });


    } catch (error) {

        console.error(
            "Unable to load sent requests:",
            error
        );

        sentRequestsList.innerHTML = `

            <div class="no-sent-requests">

                <div>⚠️</div>

                <h3>
                    Server unavailable
                </h3>

                <p>
                    Please start the RentMate backend.
                </p>

            </div>

        `;

    }

}


// Load requests when page opens
displaySentRequests();