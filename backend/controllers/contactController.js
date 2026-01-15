const Contact = require('../models/Contact');
const Supplier = require('../models/Supplier');
const { AppError } = require('../utils/errors');

// @desc    Get all contacts for a supplier
// @route   GET /api/suppliers/:supplierId/contacts
// @access  Private
exports.getContactsBySupplier = async (req, res, next) => {
  try {
    // Verify supplier belongs to user
    const supplier = await Supplier.findOne({
      _id: req.params.supplierId,
      createdBy: req.user._id
    });

    if (!supplier) {
      return next(new AppError('Supplier not found', 404));
    }

    const contacts = await Contact.find({ supplierId: req.params.supplierId }).sort({ isPrimary: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single contact
// @route   GET /api/contacts/:id
// @access  Private
exports.getContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id).populate('supplierId');

    if (!contact) {
      return next(new AppError('Contact not found', 404));
    }

    // Verify supplier belongs to user
    if (contact.supplierId.createdBy.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create contact
// @route   POST /api/suppliers/:supplierId/contacts
// @access  Private
exports.createContact = async (req, res, next) => {
  try {
    // Verify supplier belongs to user
    const supplier = await Supplier.findOne({
      _id: req.params.supplierId,
      createdBy: req.user._id
    });

    if (!supplier) {
      return next(new AppError('Supplier not found', 404));
    }

    req.body.supplierId = req.params.supplierId;

    // If setting as primary, unset other primary contacts
    if (req.body.isPrimary) {
      await Contact.updateMany(
        { supplierId: req.params.supplierId },
        { isPrimary: false }
      );
    }

    const contact = await Contact.create(req.body);

    res.status(201).json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update contact
// @route   PUT /api/contacts/:id
// @access  Private
exports.updateContact = async (req, res, next) => {
  try {
    let contact = await Contact.findById(req.params.id).populate('supplierId');

    if (!contact) {
      return next(new AppError('Contact not found', 404));
    }

    // Verify supplier belongs to user
    if (contact.supplierId.createdBy.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    // If setting as primary, unset other primary contacts
    if (req.body.isPrimary) {
      await Contact.updateMany(
        { supplierId: contact.supplierId._id, _id: { $ne: req.params.id } },
        { isPrimary: false }
      );
    }

    contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete contact
// @route   DELETE /api/contacts/:id
// @access  Private
exports.deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id).populate('supplierId');

    if (!contact) {
      return next(new AppError('Contact not found', 404));
    }

    // Verify supplier belongs to user
    if (contact.supplierId.createdBy.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

