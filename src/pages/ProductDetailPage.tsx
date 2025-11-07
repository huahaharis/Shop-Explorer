import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchProduct } from '../api/client'
import { Button, Flex, Tag } from 'antd'
import { useCart } from '../cart/CartContext'

export default function ProductDetailPage() {
  const params = useParams()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', params.id],
    queryFn: () => fetchProduct(params.id!),
    enabled: !!params.id
  })
  const { add } = useCart()

  if (isLoading) return <div style={{ padding: 24 }}>Loading...</div>
  if (isError || !data) return <div style={{ padding: 24 }}>Product not found.</div>

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: '0 auto' }}>
      <Flex gap={24} vertical={false} wrap="wrap">
        <img src={data.images?.[0]} alt={data.title} style={{ width: 380, maxWidth: '100%', borderRadius: 8, objectFit: 'cover' }} />
        <div style={{ flex: 1 }}>
          <h1 style={{ marginTop: 0 }}>{data.title}</h1>
          <Tag>{data.category?.name}</Tag>
          <p>{data.description}</p>
          <h2>${data.price?.toFixed(2)}</h2>
          <Button type="primary" onClick={() => add(data)}>Add to Cart</Button>
        </div>
      </Flex>
    </div>
  )
}
