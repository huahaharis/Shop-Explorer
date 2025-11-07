import { Button, Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useCart } from '../cart/CartContext'
import type { CartItem } from '../types/type'

export default function CartPage() {
  const { items, inc, dec, remove, subtotal, total, clear } = useCart()

  const columns: ColumnsType<CartItem> = [
    { title: 'Product', dataIndex: ['product', 'title'], key: 'title' },
    { title: 'Price', dataIndex: ['product', 'price'], key: 'price', render: (v: number) => `$${v.toFixed(2)}` },
    { title: 'Qty', key: 'qty', render: (_, r) => (
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Button size="small" onClick={() => dec(r.product.id)}>-</Button>
        <span>{r.quantity}</span>
        <Button size="small" onClick={() => inc(r.product.id)}>+</Button>
      </div>
    )},
    { title: 'Subtotal', key: 'sub', render: (_, r) => `$${(r.product.price * r.quantity).toFixed(2)}` },
    { title: 'Action', key: 'act', render: (_, r) => <Button danger onClick={() => remove(r.product.id)}>Remove</Button> }
  ]

  return (
    <div style={{ padding: 24 }}>
      <h1>Cart</h1>
      <Table<CartItem> dataSource={items} columns={columns} rowKey={r => r.product.id} pagination={false} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16, gap: 16 }}>
        <div>
          <div>Subtotal: <strong>${subtotal.toFixed(2)}</strong></div>
          <div>Total: <strong>${total.toFixed(2)}</strong></div>
        </div>
        <Button onClick={clear}>Clear</Button>
        <Button type="primary">Checkout</Button>
      </div>
    </div>
  )
}
