const express = require('express');
const { body } = require('express-validator');
const {
  getProductsBySupplier,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

const router = express.Router({ mergeParams: true });

// All routes require authentication
router.use(protect);

// Validation rules
const productValidation = [
  body('name').notEmpty().withMessage('Product name is required'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number')
];

// Routes for products by supplier (when nested under suppliers)
router
  .route('/')
  .get(getProductsBySupplier)
  .post(productValidation, validate, createProduct);

// Routes for individual products
router
  .route('/:id')
  .get(getProduct)
  .put(productValidation, validate, updateProduct)
  .delete(deleteProduct);

module.exports = router;

