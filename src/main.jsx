import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import WebsiteLayout from './components/Website/WebsiteLayout.jsx'
import HomePage from './components/Website/HomePage.jsx'
import ProductsPage from './components/Website/ProductsPage.jsx'
import AboutPage from './components/Website/AboutPage.jsx'
import ContactPage from './components/Website/ContactPage.jsx'
import CheckoutPage from './components/Website/CheckoutPage.jsx'
import OrderStatusPage from './components/Website/OrderStatusPage.jsx'
import { CartProvider } from './components/Website/CartContext.jsx'
import { OrdersProvider } from './components/Website/OrdersContext.jsx'

createRoot(document.getElementById('root')).render(
  <OrdersProvider>
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Website */}
          <Route element={<WebsiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrderStatusPage />} />
          </Route>

          {/* Admin Dashboard */}
          <Route path="/admin" element={<App />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </OrdersProvider>
)
