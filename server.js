const express = require("express");
const fs = require("fs");
const path = require("path");

const { calculateRisk, getDecision } = require("./riskEngine");

const app = express();
app.use(express.json());

// Serve frontend
app.use(express.static("public"));

// Login API
app.post("/login", (req, res) => {
    const user = req.body;

    const risk = calculateRisk(user);
    const decision = getDecision(risk);

    // Read existing logs
    const filePath = path.join(__dirname, "data.json");
    let data = [];

    try {
        data = JSON.parse(fs.readFileSync(filePath));
    } catch (err) {
        data = [];
    }

    const log = {
        username: user.username || "guest",
        location: user.location,
        device: user.device,
        risk,
        decision,
        time: new Date()
    };

    data.push(log);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.json({
        message: decision,
        risk
    });
});

// View logs API
app.get("/logs", (req, res) => {
    const data = JSON.parse(fs.readFileSync("data.json"));
    res.json(data);
});

app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});