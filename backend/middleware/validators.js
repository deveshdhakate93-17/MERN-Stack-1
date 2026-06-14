const { body, validationResult } = require('express-validator');

/**
 * Validation rules for creating a product
 */
const createProductRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 3 })
    .withMessage('Product name must be at least 3 characters')
    .isLength({ max: 100 })
    .withMessage('Product name cannot exceed 100 characters'),

  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),

  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(['Electronics', 'Apparel', 'SaaS Services', 'Hardware'])
    .withMessage('Invalid category. Must be one of: Electronics, Apparel, SaaS Services, Hardware'),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('status')
    .optional()
    .isIn(['In Stock', 'Out of Stock'])
    .withMessage('Status must be either "In Stock" or "Out of Stock"'),
];

/**
 * Validation rules for updating a product (all fields optional)
 */
const updateProductRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage('Product name must be at least 3 characters')
    .isLength({ max: 100 })
    .withMessage('Product name cannot exceed 100 characters'),

  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),

  body('category')
    .optional()
    .isIn(['Electronics', 'Apparel', 'SaaS Services', 'Hardware'])
    .withMessage('Invalid category'),

  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('status')
    .optional()
    .isIn(['In Stock', 'Out of Stock'])
    .withMessage('Status must be either "In Stock" or "Out of Stock"'),
];

/**
 * Middleware to check validation results
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => e.msg);
    const error = new Error(messages.join(', '));
    error.statusCode = 400;
    return next(error);
  }
  next();
};

module.exports = { createProductRules, updateProductRules, validate };
