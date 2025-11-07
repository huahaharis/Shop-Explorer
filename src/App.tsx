import { Layout, Menu, Badge } from 'antd'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import { useCart } from './cart/CartContext'

const { Header, Content, Footer } = Layout

export default function App() {
  const { items } = useCart()
  const location = useLocation()

  const active = location.pathname.startsWith('/cart') ? ['/cart'] :
                 location.pathname.startsWith('/product') ? ['/'] : ['/']

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ color: 'white', fontWeight: 700, marginRight: 24 }}>Shop Explorer</div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectable
          selectedKeys={active}
          items={[
            { key: '/', label: <Link to="/">Products</Link> },
            { key: '/cart', label: <Link to="/cart">Cart <Badge count={items.length} style={{ marginLeft: 8 }} /></Link> }
          ]}
        />
      </Header>
      <Content>
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </Content>
    </Layout>
  )
}
