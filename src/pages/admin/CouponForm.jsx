import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
export default function CouponForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    code: "",
    discount_type: "percentage",
    discount_value: 0,
    min_order_value: 0,
    max_discount: null,
    usage_limit: null,
    is_active: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (id) loadCoupon();
  }, [id]);
  const loadCoupon = async () => {
    try {
      setLoading(true);
      const response = await api.coupons.getById(id);
      if (response.success) {
        setFormData(response.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      if (id) {
        await api.coupons.update(id, formData);
      } else {
        await api.coupons.create(formData);
      }
      navigate("/admin/coupons");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  if (loading && id) return <LoadingSpinner />;
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">
        {id ? "Edit Coupon" : "Add Coupon"}
      </h1>
      {error && <ErrorMessage message={error} />}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-2">Code *</label>
          <input
            type="text"
            name="code"
            value={formData.code}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Discount Type *
          </label>
          <select
            name="discount_type"
            value={formData.discount_type}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
          >
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed Amount</option>
          </select>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Discount Value *
            </label>
            <input
              type="number"
              step="0.01"
              name="discount_value"
              value={formData.discount_value}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Min Order Value
            </label>
            <input
              type="number"
              step="0.01"
              name="min_order_value"
              value={formData.min_order_value}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Max Discount
            </label>
            <input
              type="number"
              step="0.01"
              name="max_discount"
              value={formData.max_discount || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Usage Limit
            </label>
            <input
              type="number"
              name="usage_limit"
              value={formData.usage_limit || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>
        </div>
        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
              className="rounded text-forest"
            />
            <span className="text-sm font-medium">Active</span>
          </label>
        </div>
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-forest text-white px-6 py-2 rounded-lg hover:bg-primaryDark transition disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Save Coupon"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/coupons")}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
