import styles from './StatusBadge.module.css'

// StatusBadge — shows different styles depending on a numeric quantity
export default function StatusBadge({ quantity }) {
  // Derive the status from the quantity
  if (quantity === 0) {
    return <span className={`${styles.badge} ${styles.danger}`}>Out of Stock</span>
  }

  if (quantity <= 3) {
    return <span className={`${styles.badge} ${styles.warning}`}>Low Stock ({quantity})</span>
  }

  return <span className={`${styles.badge} ${styles.success}`}>In Stock ({quantity})</span>
}
