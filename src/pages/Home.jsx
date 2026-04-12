import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { api } from "../lib/api";
import ProductCard from "../components/ProductCard";
import TrustBadges from "../components/TrustBadges";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80";
const CATEGORY_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80";

export default function Home() {
  const [hero, setHero] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);

      const [heroRes, productsRes, categoriesRes, testimonialsRes] =
        await Promise.all([
          api.hero_sections.getAll(),
          api.products.getAll({ featured: true }),
          api.categories.getAll(),
          api.testimonials.getAll(),
        ]);

      if (heroRes?.success && heroRes.data) {
        setHero(heroRes.data[0]);
      }

      if (productsRes?.success) {
        setProducts(productsRes.data.slice(0, 8));
      }

      if (categoriesRes?.success) {
        setCategories(categoriesRes.data);
      }

      if (testimonialsRes?.success) {
        setTestimonials(testimonialsRes.data);
      }
    } catch (err) {
      console.error("Failed to load data:", err);
      setError(err.message || "Unable to load home page data.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const renderHeroSection = () => {
    if (!hero) {
      return null;
    }

    return (
      <section
        className="relative h-[600px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${hero.background_image_url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 text-white px-4 max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            {hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-2">{hero.subtitle}</p>
          <p className="text-lg mb-8">{hero.description}</p>

          {hero.cta_text && (
            <Link
              to={hero.cta_link || "/products"}
              className="inline-flex items-center space-x-2 bg-white text-forest px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              <span>{hero.cta_text}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </section>
    );
  };

  const renderCategoriesSection = () => (
    <section className="container mx-auto px-4 py-16">
      <h2 className="font-serif text-4xl font-bold text-center mb-12">
        Explore Categories
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.slug}`}
            className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition aspect-square"
          >
            <img
              src={category.image_url}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(event) => {
                event.target.src = CATEGORY_FALLBACK_IMAGE;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <h3 className="text-white font-serif text-xl font-semibold">
                {category.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );

  const renderFeaturedSection = () => (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-4xl font-bold">Featured Products</h2>
          <Link
            to="/products"
            className="text-forest hover:underline flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );

  const renderTestimonialsSection = () => {
    if (!testimonials.length) {
      return null;
    }

    return (
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-serif text-4xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`w-5 h-5 ${
                      index < Math.floor(Number(testimonial.rating || 0))
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.image_url || DEFAULT_AVATAR}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(event) => {
                    event.target.src = DEFAULT_AVATAR;
                  }}
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div>
      {renderHeroSection()}
      <TrustBadges />
      {renderCategoriesSection()}
      {renderFeaturedSection()}
      {renderTestimonialsSection()}
    </div>
  );
}
