// npm install && npm run dev

import ProductList from './components/ProductList'
import styles from './App.module.css'

// Hardcoded data — matches Spring backend Product shape
const products = [
  { id: 1, name: 'Laptop Pro',    description: 'High-performance laptop.', price: 999.99,  stockQuantity: 5,  category: 'tech'   },
  { id: 2, name: 'Wireless Mouse', description: 'Ergonomic wireless mouse.', price: 29.99,  stockQuantity: 0,  category: 'tech'   },
  { id: 3, name: 'Standing Desk', description: 'Adjustable sit/stand desk.', price: 499.99, stockQuantity: 2,  category: 'office' },
  { id: 4, name: 'Office Chair',  description: 'Lumbar support chair.',      price: 299.99, stockQuantity: 0,  category: 'office' },
  { id: 5, name: 'Monitor 27"',   description: '4K display.',               price: 399.99, stockQuantity: 8,  category: 'tech'   },
]

export default function App() {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Product Catalog</h1>
      <p className={styles.subtitle}>{products.length} products</p>
      <ProductList products={products} />
    </div>
  )
}
