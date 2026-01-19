import { products } from '../data/products.js'
import { ProductCard } from './ProductCard.jsx'
import './products.css'

export function ProductList() {
  return (
    <section className="productSection">
      {products.length > 0 ? (
        <div className="productGrid">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              category={p.category}
              rating={p.rating}
              stock={p.stock}
              discount={p.discount}
            />
          ))}
        </div>
      ) : (
        <div className="emptyState">No products found for this category.</div>
      )}
    </section>
  )
}


