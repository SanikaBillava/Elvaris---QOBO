const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.qobo.dev";
const API_KEY = import.meta.env.VITE_API_KEY;
if (!API_KEY) {
  console.warn(
    "Warning: VITE_API_KEY is not set. API requests may fail with 401 Unauthorized.",
  );
}
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const isFormData = options.body instanceof FormData;
  const headers = { "X-API-Key": API_KEY, ...options.headers };
  if (!isFormData && !options.headers?.["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const errorData = await response
      .json()
      .catch(() => ({ message: response.statusText }));
    const errorMessage =
      errorData.error?.message || errorData.message || response.statusText;
    const error = new Error(errorMessage);
    error.response = { data: errorData, status: response.status };
    throw error;
  }
  return response.json();
}
export const api = {
  categories: {
    getAll: async () => await apiRequest("/api/v1/categories"),
    getById: async (id) => await apiRequest(`/api/v1/categories/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/categories", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/categories/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/categories/${id}`, { method: "DELETE" }),
  },
  products: {
    getAll: async (params = {}) => {
      const queryString = new URLSearchParams(params).toString();
      return await apiRequest(
        `/api/v1/products${queryString ? `?${queryString}` : ""}`,
      );
    },
    getBySlug: async (slug) =>
      await apiRequest(`/api/v1/products?slug=${slug}`),
    getById: async (id) => await apiRequest(`/api/v1/products/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/products", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/products/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/products/${id}`, { method: "DELETE" }),
  },
  reviews: {
    getAll: async () => await apiRequest("/api/v1/reviews"),
    getById: async (id) => await apiRequest(`/api/v1/reviews/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/reviews", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/reviews/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/reviews/${id}`, { method: "DELETE" }),
  },
  customers: {
    getAll: async () => await apiRequest("/api/v1/customers"),
    getById: async (id) => await apiRequest(`/api/v1/customers/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/customers", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/customers/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/customers/${id}`, { method: "DELETE" }),
  },
  orders: {
    getAll: async () => await apiRequest("/api/v1/orders"),
    getUserOrders: async () => await apiRequest("/api/v1/orders/user"),
    getById: async (id) => await apiRequest(`/api/v1/orders/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/orders", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/orders/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/orders/${id}`, { method: "DELETE" }),
  },
  coupons: {
    getAll: async () => await apiRequest("/api/v1/coupons"),
    getByCode: async (code) => await apiRequest(`/api/v1/coupons?code=${code}`),
    getById: async (id) => await apiRequest(`/api/v1/coupons/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/coupons", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/coupons/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/coupons/${id}`, { method: "DELETE" }),
  },
  hero_sections: {
    getAll: async () => await apiRequest("/api/v1/hero_sections"),
    getById: async (id) => await apiRequest(`/api/v1/hero_sections/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/hero_sections", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/hero_sections/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/hero_sections/${id}`, { method: "DELETE" }),
  },
  testimonials: {
    getAll: async () => await apiRequest("/api/v1/testimonials"),
    getById: async (id) => await apiRequest(`/api/v1/testimonials/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/testimonials", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/testimonials/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/testimonials/${id}`, { method: "DELETE" }),
  },
  videos: {
    getAll: async () => await apiRequest("/api/v1/videos"),
    getById: async (id) => await apiRequest(`/api/v1/videos/${id}`),
    create: async (data) =>
      await apiRequest("/api/v1/videos", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/videos/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: async (id) =>
      await apiRequest(`/api/v1/videos/${id}`, { method: "DELETE" }),
  },
  settings: {
    get: async () => {
      const response = await apiRequest("/api/v1/settings");
      return (response.data && response.data[0]) || null;
    },
    update: async (id, data) =>
      await apiRequest(`/api/v1/settings/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },
  payment_settings: {
    list: async () => await apiRequest("/api/v1/payment_settings"),
    create: async (data) =>
      await apiRequest("/api/v1/payment_settings", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: async (id, data) =>
      await apiRequest(`/api/v1/payment_settings/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },
  auth: {
    login: async (data) =>
      await apiRequest("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    register: async (data) =>
      await apiRequest("/api/v1/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    logout: async () =>
      await apiRequest("/api/v1/auth/logout", { method: "POST" }),
  },
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return await apiRequest("/api/v1/upload", {
      method: "POST",
      body: formData,
    });
  },
  getStorageInfo: async () => await apiRequest("/api/v1/storage"),
};
