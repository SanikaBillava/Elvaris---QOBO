import React, { useState, useEffect } from "react";
import { ShoppingBag, FolderOpen, ShoppingCart, Users } from "lucide-react";
import { api } from "../../lib/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import { CURRENCY } from "../../constants";
export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    orders: 0,
    customers: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    loadStats();
  }, []);
  const loadStats = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes, ordersRes, customersRes] =
        await Promise.all([
          api.products.getAll(),
          api.categories.getAll(),
          api.orders.getAll(),
          api.customers.getAll(),
        ]);
      const orders = ordersRes.success ? ordersRes.data : [];
      const revenue = orders.reduce(
        (sum, order) => sum + Number(order.total_amount || 0),
        0,
      );
      setStats({
        products: productsRes.success ? productsRes.data.length : 0,
        categories: categoriesRes.success ? categoriesRes.data.length : 0,
        orders: orders.length,
        customers: customersRes.success ? customersRes.data.length : 0,
        revenue,
      });
    } catch (err) {
      console.error("Failed to load stats:", err);
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <LoadingSpinner />;
  const cards = [
    {
      icon: ShoppingBag,
      label: "Products",
      value: stats.products,
      color: "bg-blue-500",
    },
    {
      icon: FolderOpen,
      label: "Categories",
      value: stats.categories,
      color: "bg-green-500",
    },
    {
      icon: ShoppingCart,
      label: "Orders",
      value: stats.orders,
      color: "bg-purple-500",
    },
    {
      icon: Users,
      label: "Customers",
      value: stats.customers,
      color: "bg-orange-500",
    },
  ];
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{card.label}</p>
                  <p className="text-3xl font-bold mt-2">{card.value}</p>
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Revenue</h2>
        <p className="text-4xl font-bold text-forest">
          {CURRENCY}
          {stats.revenue.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
