import mongoose from 'mongoose'

import Item from '../models/Item.js'
import Supplier from '../models/Supplier.js'

const supplierFields = ['name', 'contactPerson', 'phone', 'email', 'address']

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

const handleValidationError = (error, response, fallbackMessage) => {
  if (error.code === 11000) {
    response.status(400).json({ message: 'A supplier with these details already exists' })
    return true
  }

  if (error.name === 'ValidationError') {
    response.status(400).json({ message: error.message })
    return true
  }

  console.error(error)
  response.status(500).json({ message: fallbackMessage })
  return true
}

export const listSuppliers = async (_request, response) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 })
    response.json({ suppliers })
  } catch (error) {
    handleValidationError(error, response, 'Unable to fetch suppliers')
  }
}

export const getSupplier = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid supplier ID' })
  }

  try {
    const supplier = await Supplier.findById(request.params.id)

    if (!supplier) {
      return response.status(404).json({ message: 'Supplier not found' })
    }

    const items = await Item.find({ supplier: supplier._id })
      .select('name sku category quantity unit price lowStockThreshold updatedAt')
      .sort({ name: 1 })

    return response.json({ supplier, items })
  } catch (error) {
    handleValidationError(error, response, 'Unable to fetch supplier')
  }
}

export const createSupplier = async (request, response) => {
  try {
    const supplier = await Supplier.create({
      name: request.body.name,
      contactPerson: request.body.contactPerson,
      phone: request.body.phone,
      email: request.body.email,
      address: request.body.address,
    })

    return response.status(201).json({ supplier })
  } catch (error) {
    handleValidationError(error, response, 'Unable to create supplier')
  }
}

export const updateSupplier = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid supplier ID' })
  }

  try {
    const updates = Object.fromEntries(
      supplierFields.filter((field) => request.body[field] !== undefined).map((field) => [field, request.body[field]]),
    )
    const supplier = await Supplier.findByIdAndUpdate(request.params.id, updates, {
      new: true,
      runValidators: true,
    })

    if (!supplier) {
      return response.status(404).json({ message: 'Supplier not found' })
    }

    return response.json({ supplier })
  } catch (error) {
    handleValidationError(error, response, 'Unable to update supplier')
  }
}

export const deleteSupplier = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid supplier ID' })
  }

  try {
    const linkedItem = await Item.findOne({ supplier: request.params.id }).select('_id name')

    if (linkedItem) {
      return response.status(409).json({
        message: 'Cannot delete a supplier that is assigned to items',
        item: linkedItem,
      })
    }

    const supplier = await Supplier.findByIdAndDelete(request.params.id)

    if (!supplier) {
      return response.status(404).json({ message: 'Supplier not found' })
    }

    return response.json({ message: 'Supplier deleted successfully' })
  } catch (error) {
    handleValidationError(error, response, 'Unable to delete supplier')
  }
}