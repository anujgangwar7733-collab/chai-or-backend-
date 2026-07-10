const express = require("express");

const app = express();
const port = 3000;

// Home Route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Twitter Route
app.get("/twitter", (req, res) => {
  res.send("Anuj Gangwar");
});

// Login Route
app.get("/login", (req, res) => {
  res.send("Hello ji, kaise ho bhai?");
});

// Start Server
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});