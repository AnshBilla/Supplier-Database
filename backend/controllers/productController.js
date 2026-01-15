const Product = require('../models/Product');
const Supplier = require('../models/Supplier');
const { AppError } = require('../utils/errors');

// @desc    Get all products for a supplier
// @route   GET /api/suppliers/:supplierId/products
// @access  Private
exports.getProductsBySupplier = async (req, res, next) => {
  try {
    // Verify supplier belongs to user
    const supplier = await Supplier.findOne({
      _id: req.params.supplierId,
      createdBy: req.user._id
    });

    if (!supplier) {
      return next(new AppError('Supplier not found', 404));
    }

    const { category, isActive } = req.query;
    const query = { supplierId: req.params.supplierId };

    if (category) {
      query.category = category;
    }

    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Private
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('supplierId');

    if (!product) {
      return next(new AppError('Product not found', 404));
    }

    // Verify supplier belongs to user
    if (product.supplierId.createdBy.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create product
// @route   POST /api/suppliers/:supplierId/products
// @access  Private
exports.createProduct = async (req, res, next) => {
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
    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id).populate('supplierId');

    if (!product) {
      return next(new AppError('Product not found', 404));
    }

    // Verify supplier belongs to user
    if (product.supplierId.createdBy.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('supplierId');

    if (!product) {
      return next(new AppError('Product not found', 404));
    }

    // Verify supplier belongs to user
    if (product.supplierId.createdBy.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

