import { Router } from 'express';
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController';
import {
  createService,
  getServices,
  updateService,
  deleteService
} from '../controllers/serviceController';

const router = Router();

// Category routes
router.post('/category', createCategory);
router.get('/categories', getCategories);
router.put('/category/:categoryId', updateCategory);
router.delete('/category/:categoryId', deleteCategory);

// Service routes
router.post('/category/:categoryId/service', createService);
router.get('/category/:categoryId/services', getServices);
router.put('/category/:categoryId/service/:serviceId', updateService);
router.delete('/category/:categoryId/service/:serviceId', deleteService);

export default router;
