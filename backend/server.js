const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


// ================================
// DATA FILE
// ================================

const dataFolder = path.join(__dirname, "data");
const dataFile = path.join(dataFolder, "requests.json");

if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder);
}

if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]");
}


// ================================
// READ REQUESTS
// ================================

function getRequests() {

    const data = fs.readFileSync(
        dataFile,
        "utf8"
    );

    return JSON.parse(data);
}


// ================================
// SAVE REQUESTS
// ================================

function saveRequests(requests) {

    fs.writeFileSync(
        dataFile,
        JSON.stringify(requests, null, 2)
    );

}


// ================================
// TEST
// ================================

app.get("/", (req, res) => {

    res.send("RentMate Backend Running 🚀");

});


// ================================
// HEALTH CHECK
// ================================

app.get("/api/health", (req, res) => {

    res.json({
        success: true,
        message: "RentMate backend is running"
    });

});


// ================================
// SEND REQUEST
// ================================

app.post("/api/requests", (req, res) => {

    const sender = req.body.sender;
    const receiver = req.body.receiver;
    const message = req.body.message;


    if (!sender || !receiver || !message) {

        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });

    }


    const requests = getRequests();


    const existingRequest = requests.find(
        function(request) {

            return (
                request.sender === sender &&
                request.receiver === receiver &&
                request.status === "pending"
            );

        }
    );


    if (existingRequest) {

        return res.status(409).json({
            success: false,
            message: "Request already sent"
        });

    }


    const newRequest = {

        id: Date.now().toString(),

        sender: sender,

        receiver: receiver,

        message: message,

        status: "pending",

        createdAt: new Date().toISOString()

    };


    requests.push(newRequest);

    saveRequests(requests);


    res.status(201).json({

        success: true,

        message: "Connection request sent",

        request: newRequest

    });

});


// ================================
// GET RECEIVED REQUESTS
// ================================

app.get(
    "/api/requests/received/:user",
    (req, res) => {

        const user = req.params.user;

        const requests = getRequests().filter(
            function(request) {

                return request.receiver === user;

            }
        );


        res.json({

            success: true,

            requests: requests

        });

    }
);


// ================================
// GET SENT REQUESTS
// ================================

app.get(
    "/api/requests/sent/:user",
    (req, res) => {

        const user = req.params.user;

        const requests = getRequests().filter(
            function(request) {

                return request.sender === user;

            }
        );


        res.json({

            success: true,

            requests: requests

        });

    }
);


// ================================
// ACCEPT / REJECT
// ================================

app.patch(
    "/api/requests/:id",
    (req, res) => {

        const requestId = req.params.id;

        const status = req.body.status;


        if (
            status !== "accepted" &&
            status !== "rejected"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Status must be accepted or rejected"

            });

        }


        const requests = getRequests();


        const request = requests.find(
            function(item) {

                return item.id === requestId;

            }
        );


        if (!request) {

            return res.status(404).json({

                success: false,

                message: "Request not found"

            });

        }


        request.status = status;

        saveRequests(requests);


        res.json({

            success: true,

            message: "Request updated",

            request: request

        });

    }
);


// ================================
// START SERVER
// ================================

app.listen(PORT, () => {

    console.log(
        "RentMate backend running on http://localhost:5000"
    );

});