import jwt from 'jsonwebtoken'

import User from '../models/User.js'

export const protect = async (request, response, next) => {
  try {
    const authorization = request.headers.authorization

    if (!authorization?.startsWith('Bearer ')) {
      return response.status(401).json({ message: 'Authentication token is required' })
    }

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not configured')
      return response.status(500).json({ message: 'Authentication is not configured' })
    }

    const token = authorization.slice(7).trim()
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)

    if (!user) {
      return response.status(401).json({ message: 'User no longer exists' })
    }

    request.user = user
    return next()
  } catch (error) {
    return response.status(401).json({ message: 'Invalid or expired authentication token' })
  }
}

export const requireAdmin = (request, response, next) => {
  if (request.user?.role !== 'admin') {
    return response.status(403).json({ message: 'Admin access is required' })
  }

  return next()
}