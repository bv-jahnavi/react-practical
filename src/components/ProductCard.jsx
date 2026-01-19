import './products.css'

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function ProductCard({
  name,
  price,
  category,
  rating,
  stock,
  discount,
}) {
  const isPremium = price > 1000
  const hasDiscount = discount > 0
  const discountedPrice = hasDiscount
    ? Math.round(price - price * (discount / 100))
    : price

  const ratingText =
    rating >= 4.5 ? 'Excellent' : rating >= 4 ? 'Good' : 'Average'

  return (
    <div className={`productCard ${isPremium ? 'premium' : ''}`}>
      <h3 className="productName">{name}</h3>
      <p className="productLine">
        <strong>Category:</strong> {category}
      </p>
      <p className="productLine">
        <strong>Price:</strong>{' '}
        {hasDiscount ? formatINR(discountedPrice) : formatINR(price)}
        {hasDiscount ? (
          <span className="productMuted">
            {' '}
            (was {formatINR(price)}, {discount}% off)
          </span>
        ) : null}
      </p>
      <p className="productLine">
        <strong>Stock:</strong> {stock ? 'In Stock' : 'Out of Stock'}
      </p>
      <p className="productLine">
        <strong>Rating:</strong> {ratingText} ({rating})
      </p>

      {hasDiscount ? (
        <p className="productLine">
          <strong>Discount:</strong> Discount Available
        </p>
      ) : null}

      <p className="productLine">
        <strong>Type:</strong> {isPremium ? 'Premium' : 'Standard'}
      </p>
    </div>
  )
}


