const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

const products = [
  { id: 1, title: 'Smartphone', price: 999.99 },
  { id: 2, title: 'Laptop', price: 1499.99 },
  { id: 3, title: 'Headphones', price: 199.99 },
  { id: 4, title: 'Tablet', price: 599.99 },
  { id: 5, title: 'Smartwatch', price: 299.99 },
  { id: 6, title: 'Keyboard', price: 79.99 },
  { id: 7, title: 'Mouse', price: 49.99 },
  { id: 8, title: 'Monitor', price: 249.99 },
  { id: 9, title: 'Printer', price: 149.99 },
  { id: 10, title: 'Router', price: 89.99 }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});