const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const {
  createProductRules,
  updateProductRules,
  validate,
} = require('../middleware/validators');

router
  .route('/')
  .get(getAllProducts)
  .post(createProductRules, validate, createProduct);

router
  .route('/:id')
  .get(getProductById)
  .put(updateProductRules, validate, updateProduct)
  .patch(updateProductRules, validate, updateProduct)
  .delete(deleteProduct);

module.exports = router;
