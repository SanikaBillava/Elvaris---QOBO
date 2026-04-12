import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Star, ShoppingCart, Leaf, Award } from "lucide-react";
import { api } from "../lib/api";
import { useCart } from "../contexts/CartContext";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { CURRENCY } from "../constants";

const PRODUCT_IMAGE_FALLBACK =
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80";

export default function ProductDetail() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProduct();
  }, [slug]);

  async function loadProduct() {
    try {
      setLoading(true);

      const response = await api.products.getBySlug(slug);
      if (response?.success && response.data?.length > 0) {
        const productData = response.data[0];
        setProduct(productData);

        const reviewsRes = await api.reviews.getAll();
        if (reviewsRes?.success) {
          setReviews(
            reviewsRes.data.filter(
              (review) => review.product_id === productData.id,
            ),
          );
        }
      }
    } catch (err) {
      console.error("Failed to load product:", err);
      setError(err.message || "Unable to load product details.");
    } finally {
      setLoading(false);
    }
  }

  function handleAddToCart() {
    if (!product) {
      return;
    }

    addToCart(product, quantity);
    alert("Product added to cart!");
  }

  function renderRating(rating) {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < Math.floor(Number(rating || 0))
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  }

  function renderReviewsSection() {
    if (!reviews.length) {
      return null;
    }

    return (
      <div>
        <h2 className="font-serif text-3xl font-bold mb-6">Customer Reviews</h2>
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-lg border border-gray-200"
            >
              <div className="flex items-center space-x-1 mb-2">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`w-4 h-4 ${
                      index < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-2">{review.comment}</p>
              <p className="text-sm text-gray-600">- {review.customer_name}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderProduct() {
    if (!product) {
      return (
        <div className="container mx-auto px-4 py-8">
          <ErrorMessage message="Product not found" />
        </div>
      );
    }

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(event) => {
                  event.target.src = PRODUCT_IMAGE_FALLBACK;
                }}
              />
            </div>
          </div>

          <div>
            <h1 className="font-serif text-4xl font-bold mb-4">
              {product.name}
            </h1>

            <div className="flex items-center space-x-2 mb-4">
              {renderRating(product.rating)}
              <span className="text-gray-600">
                ({product.num_reviews || 0} reviews)
              </span>
            </div>

            <div className="mb-6">
              {product.compare_price && (
                <span className="text-2xl text-gray-400 line-through mr-3">
                  {CURRENCY}
                  {Number(product.compare_price || 0).toFixed(2)}
                </span>
              )}
              <span className="text-4xl font-bold text-forest">
                {CURRENCY}
                {Number(product.price || 0).toFixed(2)}
              </span>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="bg-sage/10 p-4 rounded-lg mb-6">
              <div className="flex items-center space-x-2 mb-2">
                <Leaf className="w-5 h-5 text-forest" />
                <h3 className="font-semibold">Key Ingredients</h3>
              </div>
              <p className="text-sm text-gray-700">{product.ingredients}</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold">Benefits</h3>
              </div>
              <p className="text-sm text-gray-700">{product.benefits}</p>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <label className="font-semibold">Quantity:</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(event) =>
                  setQuantity(
                    Math.max(1, parseInt(event.target.value, 10) || 1),
                  )
                }
                className="w-20 px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-forest hover:bg-primaryDark text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>

        {renderReviewsSection()}
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return renderProduct();
}
