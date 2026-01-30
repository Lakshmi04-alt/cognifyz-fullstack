const express = require("express");
const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// ✅ users array MUST be here (top-level)
const users = [];

// ✅ home route
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// ✅ form submit
app.post("/submit", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.send("All fields are required");
  }

  users.push({ name, email });

  res.render("result", { name, email });
});

// ✅ API route (THIS IS CRITICAL)
app.get("/api/users", (req, res) => {
  res.json(users);
});

// ✅ server start (ALWAYS LAST)
app.listen(4000, () => {
  console.log("Server running on port 4000");
});
