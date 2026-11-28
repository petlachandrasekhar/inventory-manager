import { Router } from 'express'

import {
  createSupplier,
  deleteSupplier,
  getSupplier,
  listSuppliers,
  updateSupplier,
} from '../controllers/supplierController.js'
import { protect, requireAdmin } from '../middleware/authMiddleware.js'
import { validateSupplier, validateSupplierUpdate } from '../middleware/validationMiddleware.js'

const router = Router()

router.get('/', listSuppliers)
router.get('/:id', getSupplier)
router.post('/', protect, validateSupplier, createSupplier)
router.put('/:id', protect, validateSupplierUpdate, updateSupplier)
router.delete('/:id', protect, requireAdmin, deleteSupplier)

export default router