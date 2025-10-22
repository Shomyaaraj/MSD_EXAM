const express = require('express');
const router = express.Router();


let products = [
  { id: 1, name: 'Product 1', price: 1.43 },
  { id: 2, name: 'Product 2', price: 5.99 }
];

router.get('/', (req, res) => {
  res.json(products);
});

router.post('/', (req, res) => {
  const newProduct = req.body;
  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = router;
