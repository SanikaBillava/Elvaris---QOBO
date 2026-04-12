import React from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { CURRENCY } from "../constants";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-green-400/50 transition-all duration-300"
    >
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80";
          }}
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center space-x-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(Number(product.rating || 0)) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">
            ({product.num_reviews || 0})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            {product.compare_price && (
              <span className="text-sm text-gray-400 line-through mr-2">
                {CURRENCY}
                {Number(product.compare_price || 0).toFixed(2)}
              </span>
            )}
            <span className="text-xl font-bold text-forest">
              {CURRENCY}
              {Number(product.price || 0).toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            className="p-2 bg-sage hover:bg-forest text-white rounded-full transition"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Link>
  );
}
