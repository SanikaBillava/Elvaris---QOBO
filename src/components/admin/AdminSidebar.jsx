import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, FolderOpen, ShoppingCart, Users, Star, Tag, Image, MessageSquare, Video, Settings, CreditCard } from 'lucide-react';

export default function AdminSidebar({ onNavigate }) {
  const location = useLocation();
  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/admin/products', icon: ShoppingBag, label: 'Products' },
    { path: '/admin/categories', icon: FolderOpen, label: 'Categories' },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/admin/customers', icon: Users, label: 'Customers' },
    { path: '/admin/reviews', icon: Star, label: 'Reviews' },
    { path: '/admin/coupons', icon: Tag, label: 'Coupons' },
    { path: '/admin/hero-sections', icon: Image, label: 'Hero Sections' },
    { path: '/admin/testimonials', icon: MessageSquare, label: 'Testimonials' },
    { path: '/admin/videos', icon: Video, label: 'Videos' },
    { path: '/admin/payment-settings', icon: CreditCard, label: 'Payment Settings' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' }
  ];

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path, item.exact);
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              onClick={onNavigate} 
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${active ? 'bg-forest text-white' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}