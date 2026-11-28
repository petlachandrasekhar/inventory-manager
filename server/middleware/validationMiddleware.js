const isBlank = (value) => typeof value !== 'string' || value.trim().length === 0
const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value)
const isNonNegativeNumber = (value) => value !== undefined && value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0
const isValidImageUrl = (value) => !value || /^https?:\/\//i.test(value.trim()) || /^data:image\//i.test(value.trim())

const badRequest = (response, message) => response.status(400).json({ message })

export const validateRegister = (request, response, next) => {
  const { name, email, password } = request.body
  if (isBlank(name) || isBlank(email) || isBlank(password)) return badRequest(response, 'Name, email, and password are required')
  if (!isEmail(email.trim())) return badRequest(response, 'Please provide a valid email')
  if (password.length < 6) return badRequest(response, 'Password must be at least 6 characters')
  return next()
}

export const validateLogin = (request, response, next) => {
  const { email, password } = request.body
  if (isBlank(email) || isBlank(password)) return badRequest(response, 'Email and password are required')
  if (!isEmail(email.trim())) return badRequest(response, 'Please provide a valid email')
  return next()
}

export const validateItemCreate = (request, response, next) => {
  const { name, sku, category, unit, quantity, price, lowStockThreshold, image } = request.body
  if ([name, sku, category, unit].some(isBlank)) return badRequest(response, 'Name, SKU, category, and unit are required')
  if (image !== undefined && image !== '' && !isValidImageUrl(image)) return badRequest(response, 'Please provide a valid image URL')
  if (!isNonNegativeNumber(quantity) || !isNonNegativeNumber(price) || (lowStockThreshold !== undefined && !isNonNegativeNumber(lowStockThreshold))) {
    return badRequest(response, 'Quantity, price, and threshold must be valid non-negative numbers')
  }
  return next()
}

export const validateItemUpdate = (request, response, next) => {
  const allowedFields = ['name', 'sku', 'category', 'image', 'quantity', 'unit', 'price', 'lowStockThreshold', 'supplier']
  const fields = Object.keys(request.body)
  if (!fields.length || fields.some((field) => !allowedFields.includes(field))) return badRequest(response, 'Provide valid item fields to update')
  if (['name', 'sku', 'category', 'unit'].some((field) => request.body[field] !== undefined && isBlank(request.body[field]))) return badRequest(response, 'Text fields cannot be blank')
  if (request.body.image !== undefined && request.body.image !== '' && !isValidImageUrl(request.body.image)) return badRequest(response, 'Please provide a valid image URL')
  if (['quantity', 'price', 'lowStockThreshold'].some((field) => request.body[field] !== undefined && !isNonNegativeNumber(request.body[field]))) return badRequest(response, 'Numeric item fields must be non-negative numbers')
  return next()
}

export const validateSupplier = (request, response, next) => {
  const { name, contactPerson, phone, email, address } = request.body
  if ([name, contactPerson, phone, email, address].some(isBlank)) return badRequest(response, 'Supplier name, contact, phone, email, and address are required')
  if (!isEmail(email.trim())) return badRequest(response, 'Please provide a valid email')
  return next()
}

export const validateSupplierUpdate = (request, response, next) => {
  const allowedFields = ['name', 'contactPerson', 'phone', 'email', 'address']
  const fields = Object.keys(request.body)
  if (!fields.length || fields.some((field) => !allowedFields.includes(field))) return badRequest(response, 'Provide valid supplier fields to update')
  if (fields.some((field) => isBlank(request.body[field]))) return badRequest(response, 'Supplier fields cannot be blank')
  if (request.body.email !== undefined && !isEmail(request.body.email.trim())) return badRequest(response, 'Please provide a valid email')
  return next()
}