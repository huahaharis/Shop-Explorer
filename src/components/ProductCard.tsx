import { Card, Button } from 'antd'
import { Link } from 'react-router-dom'
import type { Product } from '../types/type'
import { useCart } from '../cart/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <Card
      hoverable
      cover={<img src={product.images?.[0]} alt={product.title} style={{ height: 180, objectFit: 'cover' }} />}
    >
      <Card.Meta title={product.title} description={`$${product.price.toFixed(2)}`} />
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Link to={`/product/${product.id}`}><Button>Details</Button></Link>
        <Button type="primary" onClick={() => add(product)}>Add to Cart</Button>
      </div>
    </Card>
  )
}
