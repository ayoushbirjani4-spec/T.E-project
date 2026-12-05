import { Router } from 'express';
import {
  addProductReview,
  createProduct,
  deleteProduct,
  getProductByIdOrSlug,
  listProducts,
  updateProduct,
} from '../controllers/productController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();

router.get('/', listProducts);
router.get('/:idOrSlug', getProductByIdOrSlug);
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.post('/:id/reviews', protect, addProductReview);

export default router;
