import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useSettings } from "../contexts/SettingsContext";
import { api } from "../lib/api";
import PaymentQRCode from "../components/PaymentQRCode";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { CURRENCY } from "../constants";
export default function Checkout() {
  const { cart, clearCart, total } = useCart();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment_method: "upi",
  });
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const shippingCharge = (() => {
    const fee = Number(settings?.shipping_charge || 0);
    const threshold = Number(settings?.free_shipping_threshold || 0);
    if (threshold > 0 && total >= threshold) return 0;
    return fee;
  })();
  const taxRate = Number(settings?.tax_rate || 0);
  const taxAmount = (total * taxRate) / 100;
  const finalTotal = total + shippingCharge + taxAmount - discount;
  const handleApplyCoupon = async () => {
    try {
      const response = await api.coupons.getByCode(couponCode);
      if (response.success && response.data && response.data.length > 0) {
        const coupon = response.data[0];
        if (!coupon.is_active) {
          alert("This coupon is not active");
          return;
        }
        if (coupon.min_order_value && total < Number(coupon.min_order_value)) {
          alert(
            `Minimum order value is ${CURRENCY}${Number(coupon.min_order_value).toFixed(2)}`,
          );
          return;
        }
        let discountValue = 0;
        if (coupon.discount_type === "percentage") {
          discountValue = (total * Number(coupon.discount_value)) / 100;
          if (
            coupon.max_discount &&
            discountValue > Number(coupon.max_discount)
          ) {
            discountValue = Number(coupon.max_discount);
          }
        } else {
          discountValue = Number(coupon.discount_value);
        }
        setDiscount(discountValue);
        alert("Coupon applied successfully!");
      } else {
        alert("Invalid coupon code");
      }
    } catch (err) {
      console.error("Failed to apply coupon:", err);
      alert("Failed to apply coupon");
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const orderData = {
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        shipping_address: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },
        items: cart.map((item) => ({
          product_id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        subtotal: total,
        shipping_charge: shippingCharge,
        tax_amount: taxAmount,
        discount_amount: discount,
        total_amount: finalTotal,
        payment_method: formData.payment_method,
        payment_status: "pending",
        order_status: "pending",
        coupon_code: couponCode || null,
      };
      const response = await api.orders.create(orderData);
      if (response.success) {
        clearCart();
        navigate(`/order-confirmation/${response.data.id}`);
      } else {
        throw new Error(response.error?.message || "Failed to create order");
      }
    } catch (err) {
      console.error("Failed to place order:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-serif text-2xl font-bold mb-4">
              Shipping Information
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Pincode *
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-serif text-2xl font-bold mb-4">
              Payment Method
            </h2>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="payment_method"
                  value="upi"
                  checked={formData.payment_method === "upi"}
                  onChange={handleChange}
                  className="text-forest"
                />
                <span>UPI/QR Code</span>
              </label>
              <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="payment_method"
                  value="cod"
                  checked={formData.payment_method === "cod"}
                  onChange={handleChange}
                  className="text-forest"
                />
                <span>Cash on Delivery</span>
              </label>
            </div>
          </div>
          {formData.payment_method === "upi" && <PaymentQRCode />}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow sticky top-24">
            <h2 className="font-serif text-2xl font-bold mb-4">
              Order Summary
            </h2>
            <div className="space-y-2 mb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>
                    {CURRENCY}
                    {(Number(item.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>
                  {CURRENCY}
                  {total.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping:</span>
                <span>
                  {shippingCharge === 0 &&
                  Number(settings?.free_shipping_threshold || 0) > 0 ? (
                    <span className="text-green-600">FREE</span>
                  ) : (
                    `${CURRENCY}${shippingCharge.toFixed(2)}`
                  )}
                </span>
              </div>
              {taxRate > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>
                    {settings?.tax_name || "Tax"} ({taxRate}%):
                  </span>
                  <span>
                    {CURRENCY}
                    {taxAmount.toFixed(2)}
                  </span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount:</span>
                  <span>
                    - {CURRENCY}
                    {discount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-xl font-bold border-t pt-2 mt-2">
                <span>Total:</span>
                <span className="text-forest">
                  {CURRENCY}
                  {finalTotal.toFixed(2)}
                </span>
              </div>
            </div>
            {Number(settings?.free_shipping_threshold || 0) > 0 &&
              total < Number(settings.free_shipping_threshold) && (
                <p className="text-sm text-orange-600 mt-4">
                  Add {CURRENCY}
                  {(Number(settings.free_shipping_threshold) - total).toFixed(
                    2,
                  )}{" "}
                  more to get FREE SHIPPING!
                </p>
              )}
            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">
                Have a coupon?
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-sage text-white rounded-lg hover:bg-forest transition"
                >
                  Apply
                </button>
              </div>
            </div>
            {error && <ErrorMessage message={error} />}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-forest text-white py-3 rounded-lg font-semibold hover:bg-primaryDark transition disabled:bg-gray-400"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
