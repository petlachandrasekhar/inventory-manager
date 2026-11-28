import mongoose from 'mongoose'

import Item from '../models/Item.js'

const itemFields = ['name', 'sku', 'category', 'image', 'images', 'quantity', 'unit', 'price', 'lowStockThreshold', 'supplier']

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const populateSupplier = (query) => query.populate('supplier', 'name')

export const listItems = async (request, response) => {
  try {
    const { search, category } = request.query
    const page = Math.max(Number.parseInt(request.query.page, 10) || 1, 1)
    const limit = Math.min(Math.max(Number.parseInt(request.query.limit, 10) || 20, 1), 100)
    const filter = {}

    if (search?.trim()) {
      const searchExpression = new RegExp(escapeRegex(search.trim()), 'i')
      filter.$or = [{ name: searchExpression }, { sku: searchExpression }]
    }

    if (category?.trim()) {
      filter.category = category.trim()
    }

    const [items, total] = await Promise.all([
      populateSupplier(Item.find(filter).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit)),
      Item.countDocuments(filter),
    ])

    response.json({
      items,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error(error)
    response.status(500).json({ message: 'Unable to fetch items' })
  }
}

export const getLowStockItems = async (_request, response) => {
  try {
    const items = await populateSupplier(
      Item.find({ $expr: { $lte: ['$quantity', '$lowStockThreshold'] } }).sort({ quantity: 1 }),
    )

    response.json({ items })
  } catch (error) {
    console.error(error)
    response.status(500).json({ message: 'Unable to fetch low-stock items' })
  }
}

export const getItem = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid item ID' })
  }

  try {
    const item = await populateSupplier(Item.findById(request.params.id))

    if (!item) {
      return response.status(404).json({ message: 'Item not found' })
    }

    return response.json({ item })
  } catch (error) {
    console.error(error)
    return response.status(500).json({ message: 'Unable to fetch item' })
  }
}

export const createItem = async (request, response) => {
  try {
    const item = await Item.create({ ...request.body, createdBy: request.user._id })
    await item.populate('supplier', 'name')
    response.status(201).json({ item })
  } catch (error) {
    if (error.code === 11000) {
      return response.status(400).json({ message: 'An item with this SKU already exists' })
    }

    if (error.name === 'ValidationError') {
      return response.status(400).json({ message: error.message })
    }

    console.error(error)
    return response.status(500).json({ message: 'Unable to create item' })
  }
}

export const updateItem = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid item ID' })
  }

  try {
    const updates = Object.fromEntries(
      itemFields.filter((field) => request.body[field] !== undefined).map((field) => [field, request.body[field]]),
    )
    const item = await Item.findByIdAndUpdate(request.params.id, updates, {
      new: true,
      runValidators: true,
    })

    if (!item) {
      return response.status(404).json({ message: 'Item not found' })
    }

    await item.populate('supplier', 'name')
    return response.json({ item })
  } catch (error) {
    if (error.code === 11000) {
      return response.status(400).json({ message: 'An item with this SKU already exists' })
    }

    if (error.name === 'ValidationError') {
      return response.status(400).json({ message: error.message })
    }

    console.error(error)
    return response.status(500).json({ message: 'Unable to update item' })
  }
}

export const updateStock = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid item ID' })
  }

  const change = Number(request.body.change)

  if (!Number.isFinite(change)) {
    return response.status(400).json({ message: 'Stock change must be a number' })
  }

  try {
    const item = await Item.findById(request.params.id)

    if (!item) {
      return response.status(404).json({ message: 'Item not found' })
    }

    const nextQuantity = item.quantity + change

    if (nextQuantity < 0) {
      return response.status(400).json({ message: 'Quantity cannot be negative' })
    }

    item.quantity = nextQuantity
    await item.save()
    await item.populate('supplier', 'name')
    return response.json({ item })
  } catch (error) {
    console.error(error)
    return response.status(500).json({ message: 'Unable to update stock' })
  }
}

export const deleteItem = async (request, response) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid item ID' })
  }

  try {
    const item = await Item.findByIdAndDelete(request.params.id)

    if (!item) {
      return response.status(404).json({ message: 'Item not found' })
    }

    return response.json({ message: 'Item deleted successfully' })
  } catch (error) {
    console.error(error)
    return response.status(500).json({ message: 'Unable to delete item' })
  }
}