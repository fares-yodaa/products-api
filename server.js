const express = require('express');
const productsRouter = require('./routes/products');
const app = express();
const port = 3000;

app.use(express.json());
app.use('/products', productsRouter);

app.listen(port, () => {
  console.log(`running on port ${port}`);
});
