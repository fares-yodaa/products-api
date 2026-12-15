const express = require('express');
const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 }
]; 
router.get('/', (req, res) => {
  res.send(products);
});

router.post('/', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };
  res.send(newProduct);
});

router.delete('/:id', (req, res) => {
  products = products.filter(product => product.id !== parseInt(req.params.id));
  res.send(products);
});

module.exports = router;
