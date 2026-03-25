import StatusBadge from './StatusBadge'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { name, description, price, stockQuantity, category } = product

  return (
    <div className={styles.card}>
      {/* Category tag — always shown */}
      <span className={styles.category}>{category}</span>

      <h3 className={styles.name}>{name}</h3>

      {/* description is optional — only show if it exists */}
      {description && (
        <p className={styles.description}>{description}</p>
      )}

      <p className={styles.price}>${price.toFixed(2)}</p>

      {/* StockBadge component handles the in-stock/out logic */}
      <StatusBadge quantity={stockQuantity} />
    </div>
  )
}
