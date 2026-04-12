import React, { useState, useEffect } from "react";
import { api } from "../../lib/api";
import FileUpload from "../../components/FileUpload";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
export default function PaymentSettings() {
  const [formData, setFormData] = useState({
    id: "",
    upi_qr_code_url: "",
    upi_number: "",
    instructions: "",
    is_active: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    loadPaymentSettings();
  }, []);
  const loadPaymentSettings = async () => {
    try {
      setLoading(true);
      const response = await api.payment_settings.list();
      if (response.success && response.data && response.data.length > 0) {
        setFormData(response.data[0]);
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
      if (formData.id) {
        await api.payment_settings.update(formData.id, formData);
      } else {
        await api.payment_settings.create(formData);
      }
      alert("Payment settings updated successfully");
      loadPaymentSettings();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  if (loading && !formData.id) return <LoadingSpinner />;
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Payment Settings</h1>
      {error && <ErrorMessage message={error} />}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-2">UPI QR Code</label>
          <input
            type="text"
            name="upi_qr_code_url"
            value={formData.upi_qr_code_url}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest mb-2"
          />
          <FileUpload
            onUploadSuccess={(url) =>
              setFormData({ ...formData, upi_qr_code_url: url })
            }
            accept="image/*"
          />
          {formData.upi_qr_code_url && (
            <img
              src={formData.upi_qr_code_url}
              alt="QR Code Preview"
              className="mt-4 max-w-xs border rounded"
            />
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">UPI Number</label>
          <input
            type="text"
            name="upi_number"
            value={formData.upi_number}
            onChange={handleChange}
            placeholder="yourname@upi"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Payment Instructions
          </label>
          <textarea
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
            rows="4"
            placeholder="Enter payment instructions for customers"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
          />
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
            <span className="text-sm font-medium">Enable QR Code Payment</span>
          </label>
        </div>
        <div>
          <button
            type="submit"
            disabled={loading}
            className="bg-forest text-white px-6 py-2 rounded-lg hover:bg-primaryDark transition disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
