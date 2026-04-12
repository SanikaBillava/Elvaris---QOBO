import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import { CURRENCY } from "../../constants";
export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    loadOrder();
  }, [id]);
  const loadOrder = async () => {
    try {
      setLoading(true);
      const response = await api.orders.getById(id);
      if (response.success) {
        setOrder(response.data);
        setStatus(response.data.order_status);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleUpdateStatus = async () => {
    try {
      await api.orders.update(id, { order_status: status });
      alert("Order status updated");
      loadOrder();
    } catch (err) {
      alert("Failed to update: " + err.message);
    }
  };
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!order) return <ErrorMessage message="Order not found" />;
  return (
    <div className="max-w-4xl">
      <button
        onClick={() => navigate("/admin/orders")}
        className="mb-4 text-forest hover:underline"
      >
        ← Back to Orders
      </button>
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h1 className="text-3xl font-bold mb-4">Order #{order.order_number}</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Customer Information</h3>
            <p className="text-gray-700">Name: {order.customer_name}</p>
            <p className="text-gray-700">Email: {order.customer_email}</p>
            <p className="text-gray-700">Phone: {order.customer_phone}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Shipping Address</h3>
            {typeof order.shipping_address === "object" ? (
              <>
                <p className="text-gray-700">
                  {order.shipping_address.address}
                </p>
                <p className="text-gray-700">
                  {order.shipping_address.city}, {order.shipping_address.state}{" "}
                  {order.shipping_address.pincode}
                </p>
              </>
            ) : (
              <p className="text-gray-700">{order.shipping_address}</p>
            )}
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-bold mb-4">Order Items</h2>
        <div className="space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between py-2 border-b">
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
        <div className="mt-4 space-y-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>
              {CURRENCY}
              {Number(order.subtotal || 0).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>
              {CURRENCY}
              {Number(order.shipping_charge || 0).toFixed(2)}
            </span>
          </div>
          {Number(order.tax_amount || 0) > 0 && (
            <div className="flex justify-between">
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
          <div className="flex justify-between text-xl font-bold border-t pt-2">
            <span>Total:</span>
            <span>
              {CURRENCY}
              {Number(order.total_amount || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Update Order Status</h2>
        <div className="flex items-center space-x-4">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button
            onClick={handleUpdateStatus}
            className="bg-forest text-white px-6 py-2 rounded-lg hover:bg-primaryDark transition"
          >
            Update Status
          </button>
        </div>
      </div>
    </div>
  );
}
