import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { fetchProducts } from '../api/client'
import ProductCard from '../components/ProductCard'
import { Row, Col, Flex, Pagination, Empty } from 'antd'
import { SearchBar } from '../components/SearchBar'
import { CategoryFilter } from '../components/CategoryFilter'

export default function ProductsPage() {
  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState<number | undefined>()
  const [page, setPage] = useState(1)
  const pageSize = 24
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', { title, categoryId, page }],
    queryFn: () => fetchProducts({ title, categoryId, offset: (page - 1) * pageSize, limit: pageSize })
  })

  const products = data ?? []

  return (
    <div style={{ padding: 24 }}>
      <Flex gap={12} wrap="wrap" align="center" style={{ marginBottom: 16 }}>
        <SearchBar value={title} onChange={(v) => { setTitle(v); setPage(1) }} />
        <CategoryFilter value={categoryId} onChange={(v) => { setCategoryId(v); setPage(1) }} />
      </Flex>

      {isError && <div>Failed to load products.</div>}
      {isLoading ? <div>Loading...</div> : (
        products.length === 0 ? <Empty description="No products found" /> :
        <Row gutter={[16, 16]}>
          {products.map((p: any) => (
            <Col xs={24} sm={12} md={8} lg={6} key={p.id}>
              <ProductCard product={p} />
            </Col>
          ))}
        </Row>
      )}
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
        <Pagination current={page} onChange={setPage} pageSize={pageSize} total={200} showSizeChanger={false} />
      </div>
    </div>
  )
}
