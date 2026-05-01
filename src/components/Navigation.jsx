import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import { useSettings } from "../contexts/SettingsContext";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { COMPANY_NAME } from "../constants";
import Logo from "../assets/logo.png";
export default function Navigation() {
  const { settings } = useSettings();
  const { cart } = useCart();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <nav
      className="sticky top-0 z-[60] bg-green-900 border-b border-green-800 shadow-sm"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img
              src={settings?.site_logo || Logo}
              alt={settings?.site_name || COMPANY_NAME}
              className="h-[4.5rem] w-auto max-w-[240px] object-contain transform scale-[1.15] origin-left"
            />
            <span className="text-xl font-serif font-bold text-white">
              {settings?.site_name || COMPANY_NAME}
            </span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-white hover:underline hover:decoration-green-300 transition"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-white hover:underline hover:decoration-green-300 transition"
            >
              Products
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to={user ? "/account" : "/login"}
              className="relative p-2 hover:bg-green-800 rounded-full transition"
            >
              <User className="w-6 h-6 text-white" />
            </Link>
            <Link
              to="/cart"
              className="relative p-2 hover:bg-green-800 rounded-full transition"
            >
              <ShoppingCart className="w-6 h-6 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-green-900 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 hover:bg-green-800 rounded-lg text-white"
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-green-800 bg-green-900">
          <div className="px-4 py-2 space-y-2">
            <Link
              to="/"
              className="block py-2 text-white hover:underline hover:decoration-green-300"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block py-2 text-white hover:underline hover:decoration-green-300"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
