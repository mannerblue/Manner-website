// ---------------------------
// server.js
// ---------------------------

// 1️⃣ Import dependencies
const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
require("dotenv").config(); // use .env for admin credentials

// 2️⃣ Initialize app
const app = express();

// 3️⃣ Set view engine
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// 4️⃣ Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"));

// 5️⃣ Configure session
app.use(
  session({
    secret: "mysecretkey123", // change to your own secret
    resave: false,
    saveUninitialized: true
  })
);

// 6️⃣ Admin credentials (use .env or default)
const ADMIN = {
  username: process.env.ADMIN_USERNAME || "admin",
  password: process.env.ADMIN_PASSWORD || "password123"
};

// 7️⃣ Routes

// Home page
app.get("/", (req, res) => {
  res.render("home");
});

// About page
app.get("/about", (req, res) => {
  res.render("about");
});

// Gallery page
app.get("/gallery", (req, res) => {
  res.render("gallery");
});

// Contact page
app.get("/contact", (req, res) => {
  res.render("contact");
});

// Login page
app.get("/login", (req, res) => {
  res.render("login", { error: null });
});

// Handle login POST
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN.username && password === ADMIN.password) {
    req.session.authenticated = true;
    res.redirect("/admin");
  } else {
    res.render("login", { error: "Invalid username or password" });
  }
});

// Admin dashboard (protected)
app.get("/admin", (req, res) => {
  if (req.session.authenticated) {
    res.render("admin");
  } else {
    res.redirect("/login");
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

// 8️⃣ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
