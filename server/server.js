import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'

import itemRoutes from './routes/itemRoutes.js'
import authRoutes from './routes/authRoutes.js'
import supplierRoutes from './routes/supplierRoutes.js'
import { errorHandler, notFound } from './middleware/errorMiddleware.js'
import { seedDemoData } from './config/seedDemoData.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'inventory-manager-api' })
})

app.use('/api/auth', authRoutes)
app.use('/api/items', itemRoutes)
app.use('/api/suppliers', supplierRoutes)

app.use(notFound)
app.use(errorHandler)

const startServer = async () => {
  if (process.env.MONGO_URI) {
    try {
      await mongoose.connect(process.env.MONGO_URI)
      console.log('Connected to MongoDB')
      await seedDemoData()
    } catch (error) {
      console.error(`MongoDB connection failed: ${error.message}`)
      process.exitCode = 1
      return
    }
  } else {
    console.warn('MONGO_URI is not set; starting in API-only mode')
  }

  app.listen(port, () => {
    console.log(`Inventory API listening on http://localhost:${port}`)
  })
}

startServer()