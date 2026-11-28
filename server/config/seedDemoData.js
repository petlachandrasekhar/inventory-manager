import Item from '../models/Item.js'
import Supplier from '../models/Supplier.js'
import User from '../models/User.js'

const supplierData = [
  {
    name: 'Nova Supply Co.',
    contactPerson: 'Maya Chen',
    phone: '+1 555 014 8201',
    email: 'maya@novasupply.example',
    address: '18 Market Street, Austin, TX',
  },
  {
    name: 'Orbit Wholesale',
    contactPerson: 'Daniel Brooks',
    phone: '+1 555 017 4432',
    email: 'daniel@orbitwholesale.example',
    address: '72 Harbor Avenue, Seattle, WA',
  },
  {
    name: 'Atlas Goods Ltd.',
    contactPerson: 'Priya Nair',
    phone: '+1 555 019 2864',
    email: 'priya@atlasgoods.example',
    address: '205 Oak Boulevard, Chicago, IL',
  },
  {
    name: 'Lumen Office Supply',
    contactPerson: 'Ethan Cole',
    phone: '+1 555 012 6790',
    email: 'ethan@lumensupply.example',
    address: '44 Pine Road, Denver, CO',
  },
]

const itemData = [
  { name: 'Wireless Headphones', sku: 'WH-204', category: 'Electronics', quantity: 842, unit: 'units', price: 79.99, lowStockThreshold: 80, supplierName: 'Nova Supply Co.', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Canvas Backpack', sku: 'CB-118', category: 'Accessories', quantity: 128, unit: 'units', price: 48.5, lowStockThreshold: 35, supplierName: 'Orbit Wholesale', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Travel Bottle', sku: 'TB-056', category: 'Lifestyle', quantity: 18, unit: 'units', price: 16.75, lowStockThreshold: 25, supplierName: 'Nova Supply Co.', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Desk Charging Hub', sku: 'CH-310', category: 'Electronics', quantity: 64, unit: 'units', price: 39.99, lowStockThreshold: 20, supplierName: 'Orbit Wholesale', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Ergonomic Desk Lamp', sku: 'DL-442', category: 'Office', quantity: 37, unit: 'units', price: 62.0, lowStockThreshold: 12, supplierName: 'Lumen Office Supply', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Steel Water Flask', sku: 'WF-207', category: 'Lifestyle', quantity: 92, unit: 'units', price: 24.5, lowStockThreshold: 18, supplierName: 'Atlas Goods Ltd.', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Wireless Keyboard', sku: 'WK-515', category: 'Electronics', quantity: 11, unit: 'units', price: 54.99, lowStockThreshold: 15, supplierName: 'Nova Supply Co.', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Recycled Notebook', sku: 'NB-128', category: 'Office', quantity: 240, unit: 'packs', price: 8.75, lowStockThreshold: 40, supplierName: 'Lumen Office Supply', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80'] },
  { name: 'Travel Organizer', sku: 'TO-089', category: 'Accessories', quantity: 59, unit: 'units', price: 29.95, lowStockThreshold: 14, supplierName: 'Atlas Goods Ltd.', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80', images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80'] },
]

export const seedDemoData = async () => {
  const user = await User.findOne().sort({ createdAt: 1 })

  if (!user) {
    console.log('Demo data skipped: create a user first.')
    return
  }

  const suppliers = new Map()
  for (const data of supplierData) {
    const supplier = await Supplier.findOneAndUpdate(
      { email: data.email },
      { $setOnInsert: data },
      { new: true, upsert: true },
    )
    suppliers.set(supplier.name, supplier)
  }

  for (const data of itemData) {
    const supplier = suppliers.get(data.supplierName)
    const item = await Item.findOneAndUpdate(
      { sku: data.sku },
      {
        $set: {
          name: data.name,
          sku: data.sku,
          category: data.category,
          image: data.image || '',
          images: data.images || (data.image ? [data.image] : []),
          quantity: data.quantity,
          unit: data.unit,
          price: data.price,
          lowStockThreshold: data.lowStockThreshold,
          supplier: supplier._id,
          createdBy: user._id,
        },
      },
      { new: true, upsert: true, runValidators: true },
    )

    await Supplier.updateOne(
      { _id: supplier._id },
      { $addToSet: { itemsSupplied: item._id } },
    )
  }

  console.log('Demo inventory data is ready')
}
