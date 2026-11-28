import { Router } from 'express'

import {
  createItem,
  deleteItem,
  getItem,
  getLowStockItems,
  listItems,
  updateItem,
  updateStock,
} from '../controllers/itemController.js'
import { protect } from '../middleware/authMiddleware.js'
import { validateItemCreate, validateItemUpdate } from '../middleware/validationMiddleware.js'

const router = Router()

router.get('/', listItems)
router.get('/low-stock', getLowStockItems)
router.get('/:id', getItem)
router.post('/', protect, validateItemCreate, createItem)
router.put('/:id', protect, validateItemUpdate, updateItem)
router.patch('/:id/stock', protect, updateStock)
router.delete('/:id', protect, deleteItem)

export default router