
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to Lazeez API!");
});

app.get("/about", (req, res) => {
    res.send("This is Lazeez API");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
