const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Always create file if missing
function readData() {
    const path = __dirname + "/students.json";   // PATH FIXED

    if (!fs.existsSync(path)) {
        fs.writeFileSync(path, "[]", "utf8");
    }
    return JSON.parse(fs.readFileSync(path, "utf8"));
}

function writeData(data) {
    const path = __dirname + "/students.json";
    fs.writeFileSync(path, JSON.stringify(data, null, 2));
}

// Routes
app.post("/students", (req, res) => {
    const students = readData();
    students.push(req.body);
    writeData(students);
    res.json({ message: "Student added!", data: req.body });
});

app.get("/students", (req, res) => {
    const students = readData();
    res.json(students);
});

app.listen(5000, () => {
    console.log("Server Running on http://localhost:3000");
});
