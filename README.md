# React Lists & Conditionals — Class Exercise

A small product catalog app built with React + Vite. Use it to practice the core patterns you'll use in almost every React project: components, props, list rendering, and conditional rendering.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Project structure

```
src/
  App.jsx               # Root component — holds the product data
  components/
    ProductList.jsx     # Receives the array, maps over it
    ProductCard.jsx     # Displays one product; uses conditional rendering
    StatusBadge.jsx     # Shows In Stock / Low Stock / Out of Stock
```

---

## Exercises

### Exercise 1 — Add a new product

**File:** `src/App.jsx`

Add a sixth product to the `products` array. Give it any name, description, price, stockQuantity, and category you like.

**Check:** The new card should appear in the grid automatically — you didn't have to touch `ProductList` or `ProductCard` at all. This is the power of list rendering with `.map()`.

---

### Exercise 2 — Change the low-stock threshold

**File:** `src/components/StatusBadge.jsx`

Right now a product shows "Low Stock" when `quantity <= 3`. Change that threshold to `5` so that products with 5 or fewer items also show the warning badge.

**Check:** The "Monitor 27"" card (quantity 8) should stay green, but "Standing Desk" (quantity 2) and "Laptop Pro" (quantity 5) should both show the yellow warning badge.

---

### Exercise 3 — Show a "Sale" label on cheap products

**File:** `src/components/ProductCard.jsx`

Add a conditional that shows the text `On Sale!` (or wrap it in a `<span>`) when the product's `price` is less than `50`.

**Check:** Only the "Wireless Mouse" ($29.99) card should display the sale label.

---

### Exercise 4 — Filter the list to one category

**File:** `src/App.jsx`

Before passing `products` to `<ProductList>`, filter the array so only `"tech"` products are shown. Use the `.filter()` array method.

```js
const techProducts = products.filter(p => p.category === 'tech')
```

Pass `techProducts` to `<ProductList>` instead of `products`.

**Check:** Only Laptop Pro, Wireless Mouse, and Monitor 27" should appear. Update the subtitle count so it still shows the correct number.

---

### Exercise 5 — Build a new `PriceTag` component

**Files:** create `src/components/PriceTag.jsx`, then use it in `ProductCard.jsx`

Extract the price display into its own component. It should accept a `price` prop and render it formatted with a dollar sign.

```jsx
// PriceTag.jsx
export default function PriceTag({ price }) {
  return <p>${price.toFixed(2)}</p>
}
```

Then replace the `<p className={styles.price}>` line in `ProductCard.jsx` with `<PriceTag price={price} />`.

**Check:** The app should look exactly the same — you've just moved the logic into a reusable component.

---

## Key concepts covered

| Concept | Where to look |
|---|---|
| Passing props | `App.jsx` → `ProductList` → `ProductCard` |
| List rendering with `.map()` | `ProductList.jsx` |
| The `key` prop | `ProductList.jsx` |
| Empty-state handling | `ProductList.jsx` (early return) |
| Conditional rendering (`&&`) | `ProductCard.jsx` (description) |
| Conditional rendering (`if`) | `StatusBadge.jsx` |
| Component composition | `ProductCard` renders `StatusBadge` |
