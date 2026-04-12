import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { api } from "../lib/api";
import PaymentQRCode from "../components/PaymentQRCode";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { CURRENCY } from "../constants";
export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    loadOrder();
  }, [id]);
  const loadOrder = async () => {
    try {
      setLoading(true);
      const response = await api.orders.getById(id);
      if (response.success) {
        setOrder(response.data);
      }
    } catch (err) {
      console.error("Failed to load order:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!order) return <ErrorMessage message="Order not found" />;
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-8">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
        <h1 className="font-serif text-4xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-gray-600">
          Thank you for your order. Your order number is{" "}
          <strong>{order.order_number}</strong>
        </p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="font-serif text-2xl font-bold mb-4">Order Details</h2>
        <div className="space-y-3 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-600">Order Number:</span>
            <span className="font-semibold">{order.order_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Payment Method:</span>
            <span className="font-semibold capitalize">
              {order.payment_method}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Order Status:</span>
            <span className="font-semibold capitalize">
              {order.order_status}
            </span>
          </div>
        </div>
        <h3 className="font-semibold text-lg mb-3">Items:</h3>
        <div className="space-y-2 mb-4">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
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
              {Number(order.subtotal || 0).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Shipping:</span>
            <span>
              {CURRENCY}
              {Number(order.shipping_charge || 0).toFixed(2)}
            </span>
          </div>
          {Number(order.tax_amount || 0) > 0 && (
            <div className="flex justify-between text-gray-700">
              <span>Tax:</span>
              <span>
                {CURRENCY}
                {Number(order.tax_amount).toFixed(2)}
              </span>
            </div>
          )}
          {Number(order.discount_amount || 0) > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount:</span>
              <span>
                - {CURRENCY}
                {Number(order.discount_amount).toFixed(2)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-xl font-bold border-t pt-2 mt-2">
            <span>Total:</span>
            <span className="text-forest">
              {CURRENCY}
              {Number(order.total_amount || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      {order.payment_method === "upi" && (
        <div className="mb-6">
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
            <p className="text-yellow-800 font-medium">
              Please complete payment to confirm your order
            </p>
          </div>
          <PaymentQRCode orderNumber={order.order_number} />
        </div>
      )}
      <div className="text-center">
        <Link
          to="/products"
          className="inline-block bg-forest text-white px-8 py-3 rounded-lg font-semibold hover:bg-primaryDark transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
