import React, { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { useSettings } from "../../contexts/SettingsContext";
import FileUpload from "../../components/FileUpload";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
export default function Settings() {
  const { loadSettings } = useSettings();
  const [formData, setFormData] = useState({
    id: "",
    site_name: "",
    site_logo: "",
    contact_phone: "",
    contact_email: "",
    whatsapp_number: "",
    social_facebook: "",
    social_instagram: "",
    social_twitter: "",
    address: "",
    shipping_charge: "",
    tax_rate: "",
    tax_name: "",
    free_shipping_threshold: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    loadSettingsData();
  }, []);
  const loadSettingsData = async () => {
    try {
      setLoading(true);
      const data = await api.settings.get();
      if (data) {
        setFormData(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await api.settings.update(formData.id, formData);
      await loadSettings();
      alert("Settings updated successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  if (loading && !formData.id) return <LoadingSpinner />;
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Website Settings</h1>
      {error && <ErrorMessage message={error} />}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Site Name *
              </label>
              <input
                type="text"
                name="site_name"
                value={formData.site_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Site Logo URL
              </label>
              <input
                type="text"
                name="site_logo"
                value={formData.site_logo}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest mb-2"
              />
              <FileUpload
                onUploadSuccess={(url) =>
                  setFormData({ ...formData, site_logo: url })
                }
                accept="image/*"
              />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Contact Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input
                type="text"
                name="contact_phone"
                value={formData.contact_phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="contact_email"
                value={formData.contact_email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                WhatsApp Number
              </label>
              <input
                type="text"
                name="whatsapp_number"
                value={formData.whatsapp_number}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Shipping & Taxes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700">
                Shipping Configuration
              </h3>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Default Shipping Fee
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  name="shipping_charge"
                  value={formData.shipping_charge}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Fee added to all orders
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Free Shipping Minimum (Optional)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  name="free_shipping_threshold"
                  value={formData.free_shipping_threshold}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Orders above this amount get free shipping
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700">
                Tax Configuration
              </h3>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Tax Label
                </label>
                <input
                  type="text"
                  name="tax_name"
                  value={formData.tax_name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
                <p className="text-sm text-gray-500 mt-1">
                  E.g., GST, VAT, Sales Tax
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Tax Percentage
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  name="tax_rate"
                  value={formData.tax_rate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Enter percentage (e.g., 18 for 18%)
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Social Media</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Facebook URL
              </label>
              <input
                type="text"
                name="social_facebook"
                value={formData.social_facebook}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Instagram URL
              </label>
              <input
                type="text"
                name="social_instagram"
                value={formData.social_instagram}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Twitter URL
              </label>
              <input
                type="text"
                name="social_twitter"
                value={formData.social_twitter}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
          </div>
        </div>
        <div>
          <button
            type="submit"
            disabled={loading}
            className="bg-forest text-white px-8 py-3 rounded-lg hover:bg-primaryDark transition disabled:bg-gray-400 font-semibold"
          >
            {loading ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
