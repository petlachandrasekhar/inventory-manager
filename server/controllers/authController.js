import jwt from 'jsonwebtoken'

import User from '../models/User.js'

const getJwtSecret = () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured')
  }

  return process.env.JWT_SECRET
}

const createToken = (user) => jwt.sign(
  { id: user._id.toString(), role: user.role },
  getJwtSecret(),
  { expiresIn: '7d' },
)

export const register = async (request, response) => {
  try {
    const { name, email, password } = request.body

    if (!name || !email || !password) {
      return response.status(400).json({ message: 'Name, email, and password are required' })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const existingUser = await User.findOne({ email: normalizedEmail })

    if (existingUser) {
      return response.status(400).json({ message: 'A user with this email already exists' })
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'staff',
    })

    return response.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token: createToken(user),
    })
  } catch (error) {
    if (error.code === 11000) {
      return response.status(400).json({ message: 'A user with this email already exists' })
    }

    console.error(error)
    return response.status(500).json({ message: 'Unable to register user' })
  }
}

export const login = async (request, response) => {
  try {
    const { email, password } = request.body

    if (!email || !password) {
      return response.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
    const passwordMatches = user && await user.comparePassword(password)

    if (!passwordMatches) {
      return response.status(401).json({ message: 'Invalid email or password' })
    }

    return response.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token: createToken(user),
    })
  } catch (error) {
    console.error(error)
    return response.status(500).json({ message: 'Unable to log in' })
  }
}

export const getCurrentUser = (request, response) => {
  response.json({
    user: {
      id: request.user._id,
      name: request.user.name,
      email: request.user.email,
      role: request.user.role,
      createdAt: request.user.createdAt,
    },
  })
}