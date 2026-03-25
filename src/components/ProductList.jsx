import ProductCard from './ProductCard'
import styles from './ProductList.module.css'

export default function ProductList({ products }) {
  // Early return for empty state
  if (!products || products.length === 0) {
    return <p className={styles.empty}>No products found.</p>
  }

  return (
    <div className={styles.grid}>
      {/* .map() + key prop — the standard list rendering pattern */}
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
