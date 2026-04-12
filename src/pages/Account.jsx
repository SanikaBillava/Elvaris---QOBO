import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { CURRENCY } from '../constants';

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.orders.getUserOrders();
      if (response.success) {
        setOrders(response.data || []);
      } else {
        setError('Failed to load orders');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return <LoadingSpinner />;
  }

  const firstName = user.name ? user.name.split(' ')[0] : 'User';

  const renderOrders = () => {
    if (loading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return <ErrorMessage message={error} />;
    }

    if (!orders.length) {
      return (
        <div className="text-center py-16">
          <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
            Your journey with Elvaris is just beginning
          </h3>
          <p className="text-gray-600 mb-8">
            Discover our natural beauty products and start your wellness journey.
          </p>
          <Link
            to="/products"
            className="inline-block bg-forest hover:bg-primaryDark text-white px-8 py-3 rounded-2xl font-semibold transition"
          >
            Shop Now
          </Link>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center space-x-4">
              <img
                src={order.items?.[0]?.image_url || 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=100&q=80'}
                alt={order.items?.[0]?.name || 'Product'}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  Order #{order.order_number}
                </h4>
                <p className="text-sm text-gray-600">
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600">
                  {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-forest">
                  {CURRENCY}{Number(order.total_amount || 0).toFixed(2)}
                </p>
                <span className="inline-block bg-sage text-white text-xs px-2 py-1 rounded-full mt-1">
                  Delivered
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return renderOrders();
      case 'addresses':
        return <div className="text-center py-16"><p className="text-gray-600">Addresses feature coming soon</p></div>;
      case 'profile':
        return <div className="text-center py-16"><p className="text-gray-600">Profile settings coming soon</p></div>;
      default:
        return renderOrders();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold text-gray-900">
          Welcome back, {firstName}.
        </h1>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('orders')}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  activeTab === 'orders'
                    ? 'bg-forest text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                My Orders
              </button>
              <button
                onClick={() => setActiveTab('addresses')}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  activeTab === 'addresses'
                    ? 'bg-forest text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Addresses
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  activeTab === 'profile'
                    ? 'bg-forest text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Profile
              </button>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>

        <div className="md:col-span-3">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
