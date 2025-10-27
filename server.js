// server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Enable CORS so frontend (React) can access backend
app.use(cors());

// Dummy product data
const products = [
  { name: "Laptop", price: 1200 },
  { name: "Smartphone", price: 800 },
  { name: "Headphones", price: 150 },
  { name: "Keyboard", price: 100 },
];

// ✅ Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Product API! Visit /api/products to view data.");
});

// ✅ Product route
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`🔗 Try opening: http://localhost:${PORT}/api/products`);
});
