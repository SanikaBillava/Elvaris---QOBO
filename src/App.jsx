import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  AdminProtectedRoute,
  initializeAdminAuthFromUrl,
} from "@qobo/admin-auth";
import { SettingsProvider } from "./contexts/SettingsContext";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Login from "./pages/Login";
import Account from "./pages/Account";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProductList from "./pages/admin/ProductList";
import ProductForm from "./pages/admin/ProductForm";
import CategoryList from "./pages/admin/CategoryList";
import CategoryForm from "./pages/admin/CategoryForm";
import OrderList from "./pages/admin/OrderList";
import OrderDetail from "./pages/admin/OrderDetail";
import CustomerList from "./pages/admin/CustomerList";
import ReviewList from "./pages/admin/ReviewList";
import CouponList from "./pages/admin/CouponList";
import CouponForm from "./pages/admin/CouponForm";
import HeroList from "./pages/admin/HeroList";
import HeroForm from "./pages/admin/HeroForm";
import TestimonialList from "./pages/admin/TestimonialList";
import TestimonialForm from "./pages/admin/TestimonialForm";
import VideoList from "./pages/admin/VideoList";
import VideoForm from "./pages/admin/VideoForm";
import Settings from "./pages/admin/Settings";
import PaymentSettings from "./pages/admin/PaymentSettings";
if (typeof window !== "undefined" && import.meta.env.VITE_PROJECT_ID) {
  if (!window.QOBO_CONFIG) window.QOBO_CONFIG = {};
  window.QOBO_CONFIG.projectId = import.meta.env.VITE_PROJECT_ID;
}
export default function App() {
  useEffect(() => {
    initializeAdminAuthFromUrl();
  }, []);
  return (
    <SettingsProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
          <Navigation />
          <div className="flex flex-col min-h-screen">
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/account" element={<Account />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:slug" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route
                  path="/order-confirmation/:id"
                  element={<OrderConfirmation />}
                />
                <Route
                  path="/admin/*"
                  element={
                    <AdminProtectedRoute>
                      <AdminLayout />
                    </AdminProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboard />} />
                  <Route path="products" element={<ProductList />} />
                  <Route path="products/new" element={<ProductForm />} />
                  <Route path="products/:id" element={<ProductForm />} />
                  <Route path="categories" element={<CategoryList />} />
                  <Route path="categories/new" element={<CategoryForm />} />
                  <Route path="categories/:id" element={<CategoryForm />} />
                  <Route path="orders" element={<OrderList />} />
                  <Route path="orders/:id" element={<OrderDetail />} />
                  <Route path="customers" element={<CustomerList />} />
                  <Route path="reviews" element={<ReviewList />} />
                  <Route path="coupons" element={<CouponList />} />
                  <Route path="coupons/new" element={<CouponForm />} />
                  <Route path="coupons/:id" element={<CouponForm />} />
                  <Route path="hero-sections" element={<HeroList />} />
                  <Route path="hero-sections/new" element={<HeroForm />} />
                  <Route path="hero-sections/:id" element={<HeroForm />} />
                  <Route path="testimonials" element={<TestimonialList />} />
                  <Route
                    path="testimonials/new"
                    element={<TestimonialForm />}
                  />
                  <Route
                    path="testimonials/:id"
                    element={<TestimonialForm />}
                  />
                  <Route path="videos" element={<VideoList />} />
                  <Route path="videos/new" element={<VideoForm />} />
                  <Route path="videos/:id" element={<VideoForm />} />
                  <Route path="settings" element={<Settings />} />
                  <Route
                    path="payment-settings"
                    element={<PaymentSettings />}
                  />
                </Route>
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
