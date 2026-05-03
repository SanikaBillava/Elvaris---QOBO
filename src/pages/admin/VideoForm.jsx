import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import FileUpload from "../../components/FileUpload";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

export default function VideoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    product_name: "",
    video_url: "",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      loadVideo();
    }
  }, [id]);

  const loadVideo = async () => {
    try {
      setLoading(true);
      const response = await api.videos.getById(id);
      if (response.success && response.data) {
        setFormData({
          product_name: response.data.product_name || "",
          video_url: response.data.video_url || "",
        });
      }
    } catch (err) {
      setError("Failed to load video details");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");

      if (!formData.video_url) {
        throw new Error("Video URL or File is required");
      }

      if (id) {
        await api.videos.update(id, formData);
      } else {
        await api.videos.create(formData);
      }
      navigate("/admin/videos");
    } catch (err) {
      setError(err.message || "Failed to save video");
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          {id ? "Edit Video" : "Add New Video"}
        </h1>
        <button
          onClick={() => navigate("/admin/videos")}
          className="text-gray-600 hover:text-gray-900"
        >
          Back to Videos
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
          <h2 className="text-xl font-semibold mb-4">Video Details</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name Mentions
            </label>
            <input
              type="text"
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent"
              placeholder="e.g. Shahi Ubtan Face Wash"
              required
            />
            <p className="text-xs text-gray-500 mt-1">This will be displayed as a glassmorphism overlay on the video card.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Video File or URL
            </label>
            <div className="space-y-4">
              <FileUpload
                accept="video/mp4,video/*"
                maxSizeMB={50}
                onUploadSuccess={(url) =>
                  setFormData((prev) => ({ ...prev, video_url: url }))
                }
                onUploadError={setError}
                currentFile={formData.video_url}
              />
              <div className="flex items-center space-x-2">
                <span className="text-gray-400">OR</span>
                <input
                  type="text"
                  name="video_url"
                  value={formData.video_url}
                  onChange={handleChange}
                  placeholder="Paste YouTube, Instagram, or direct MP4 URL"
                  className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate("/admin/videos")}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-forest text-white rounded-lg hover:bg-primaryDark transition disabled:opacity-50"
          >
            {saving ? "Saving..." : id ? "Update Video" : "Save Video"}
          </button>
        </div>
      </form>
    </div>
  );
}
