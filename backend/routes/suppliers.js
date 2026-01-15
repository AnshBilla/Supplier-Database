const express = require('express');
const { body } = require('express-validator');
const {
  getSuppliers,
  getSupplier,
  createSupplier,
  updateSupplier,
  deleteSupplier
} = require('../controllers/supplierController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Validation rules
const supplierValidation = [
  body('name').notEmpty().withMessage('Supplier name is required'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
  body('status').optional().isIn(['active', 'inactive', 'pending']).withMessage('Invalid status')
];

router
  .route('/')
  .get(getSuppliers)
  .post(supplierValidation, validate, createSupplier);

router
  .route('/:id')
  .get(getSupplier)
  .put(supplierValidation, validate, updateSupplier)
  .delete(deleteSupplier);

// Nested routes for contacts and products
router.use('/:supplierId/contacts', require('./contacts'));
router.use('/:supplierId/products', require('./products'));

module.exports = router;

