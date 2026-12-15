import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { Header, Footer } from './components/Layout'
import { getStored, initialProducts } from './data/store'
import Home from './pages/Home'
import About from './pages/About'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'
import Account from './pages/Account'
import Admin from './pages/Admin'

export default function App() {
  const [products, setProducts] = useState(() => getStored('gm_products', initialProducts))
  const [cart, setCart] = useState(() => getStored('gm_cart', []))
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('gm_products', JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem('gm_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product, qty = 1) => {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id)
      return found
        ? items.map((item) => item.id === product.id ? { ...item, qty: item.qty + qty } : item)
        : [...items, { ...product, qty }]
    })
    setToast(`${product.name} ditambahkan ke keranjang`)
    window.setTimeout(() => setToast(''), 2500)
  }

  const cartCount = cart.reduce((total, item) => total + item.qty, 0)

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home products={products} onAdd={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/catalog" element={<Catalog products={products} onAdd={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetail products={products} onAdd={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<Admin products={products} setProducts={setProducts} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105"
      >
        <Phone size={25} />
      </a>
      {toast && (
        <div className="fixed bottom-24 right-5 z-50 rounded-xl bg-[#001845] px-5 py-3 text-sm font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  )
}
