const express = require('express');
const { body } = require('express-validator');
const {
  getContactsBySupplier,
  getContact,
  createContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

const router = express.Router({ mergeParams: true });

// All routes require authentication
router.use(protect);

// Validation rules
const contactValidation = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').optional().isEmail().withMessage('Please provide a valid email')
];

// Routes for contacts by supplier (when nested under suppliers)
router
  .route('/')
  .get(getContactsBySupplier)
  .post(contactValidation, validate, createContact);

// Routes for individual contacts
router
  .route('/:id')
  .get(getContact)
  .put(contactValidation, validate, updateContact)
  .delete(deleteContact);

module.exports = router;

