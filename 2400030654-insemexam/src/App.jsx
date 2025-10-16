import React, { useEffect, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Classic Tee', price: 499, desc: 'Comfortable cotton t-shirt', stock: 12 },
  { id: 2, name: 'Running Shoes', price: 2499, desc: 'Lightweight running shoes', stock: 5 },
  { id: 3, name: 'Denim Jacket', price: 1999, desc: 'Stylish denim jacket', stock: 3 },
  { id: 4, name: 'Backpack', price: 899, desc: 'Durable everyday backpack', stock: 8 }
]

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return width
}

export default function App() {
  const width = useWindowWidth()
  const isDesktop = width >= 768
  const [cart, setCart] = useState([])

  function addToCart(p) {
    setCart(prev => {
      const found = prev.find(i => i.id === p.id)
      if (found) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...p, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  function changeQty(id, delta) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  }

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <div className="shop-root">
      <header className="shop-header">
        <h1>Mini E-Shop</h1>
        <div className="shop-meta">{isDesktop ? 'Desktop view' : 'Mobile view'} • {width}px</div>
      </header>

      <main className={isDesktop ? 'shop horizontal' : 'shop vertical'}>
        <section className="products">
          {products.map(p => (
            <article key={p.id} className="product card">
              <div className="product-media">
                <div className="product-placeholder">{p.name.charAt(0)}</div>
              </div>
              <div className="product-body">
                <h2 className="product-title">{p.name}</h2>
                <p className="product-desc">{p.desc}</p>
                <div className="product-row">
                  <div className="product-price">₹{p.price}</div>
                  <button className="btn" onClick={() => addToCart(p)} disabled={p.stock === 0}>Add</button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <aside className="cart card">
          <h2>Cart</h2>
          {cart.length === 0 ? (
            <p className="empty">Your cart is empty</p>
          ) : (
            <ul className="cart-list">
              {cart.map(item => (
                <li key={item.id} className="cart-item">
                  <div className="ci-left">
                    <div className="ci-title">{item.name}</div>
                    <div className="ci-price">₹{item.price}</div>
                  </div>
                  <div className="ci-right">
                    <div className="qty-controls">
                      <button onClick={() => changeQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => changeQty(item.id, 1)}>+</button>
                    </div>
                    <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="cart-footer">
            <div className="total">Total: ₹{total}</div>
            <button className="checkout" disabled={cart.length === 0}>Checkout</button>
          </div>
        </aside>
      </main>
    </div>
  )
}
