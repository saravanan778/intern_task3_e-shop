const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  productPhotoUpload,
  deleteProductImage,
  createProductReview,
  getTopProducts
} = require('../controllers/productController');

const { protect, authorize } = require('../middleware/auth');
const advancedResults = require('../middleware/advancedResults');
const Product = require('../models/Product');

const router = express.Router();

// Re-route into other resource routers
// Example: router.use('/:productId/reviews', reviewRouter);

// Public routes
router
  .route('/')
  .get(
    advancedResults(Product, {
      path: 'user',
      select: 'name email'
    }),
    getProducts
  )
  .post(protect, authorize('admin'), createProduct);

router.get('/top', getTopProducts);

router
  .route('/:id')
  .get(getProduct)
  .put(protect, authorize('admin'), updateProduct)
  .delete(protect, authorize('admin'), deleteProduct);

router
  .route('/:id/photo')
  .put(protect, authorize('admin'), productPhotoUpload);

router
  .route('/:id/images/:imageId')
  .delete(protect, authorize('admin'), deleteProductImage);

router
  .route('/:id/reviews')
  .post(protect, createProductReview);

module.exports = router;
