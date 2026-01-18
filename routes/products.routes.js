const router = require("express").Router();
const { readDB, writeDB } = require("../utils/db");

// Create Product
router.post("/", (req, res) => {
  const db = readDB();
  const product = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price,
    stock: req.body.stock
  };

  db.products.push(product);
  writeDB(db);

  res.status(201).json(product);
});

// Get All Products
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.products);
});

module.exports = router;
