import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote } from "lucide-react";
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

  const productImages = [
    "/Products/Apricot scrub.jpeg",
    "/Products/Salic Face Wash.jpeg",
    "/Products/adv hair serum.jpeg",
    "/Products/de pigment serum.jpeg",
    "/Products/fermented rice water face wash.jpeg",
    "/Products/hair tonic serum.jpeg",
    "/Products/herbal premium hair oil.jpeg",
    "/Products/matte sunscreen.jpeg",
    "/Products/papaya face wash.jpeg",
    "/Products/pigmnet control cream.jpeg",
    "/Products/pore minimizing serum.jpeg",
    "/Products/salic serum.jpeg",
    "/Products/shahi ubtan face wash.jpeg",
    "/Products/skin hydrating face wash.jpeg",
    "/Products/skin hydrating serum.jpeg",
    "/Products/skin lift serum.jpeg",
    "/Products/tan removal pack.jpeg",
    "/Products/under eye roll-on gel.jpeg",
    "/Products/viatmin c cream.jpeg",
    "/Products/vitamin c face wash.jpeg",
    "/Products/vitamin c serum.jpeg"
  ];

  const marqueeImages = [...productImages, ...productImages];

  const renderHeroSection = () => {
    if (!hero) {
      return null;
    }

    return (
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-black">
        {/* Marquee Background */}
        <div className="absolute inset-0 z-0 opacity-55 flex items-center">
          <div className="flex animate-marquee h-full" style={{ width: 'max-content' }}>
            {marqueeImages.map((src, index) => (
              <div
                key={index}
                className="w-[200px] sm:w-[300px] h-full flex-shrink-0"
              >
                <img
                  src={src}
                  alt={`Product ${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Overlay Content */}
        <div className="relative z-10 max-w-3xl text-center px-4 flex flex-col items-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-white drop-shadow-2xl">
            {hero.title}
          </h1>
          <p className="text-lg md:text-xl mb-3 text-white/90 tracking-[0.2em] uppercase text-sm font-medium drop-shadow-xl">
            {hero.subtitle}
          </p>
          <p className="text-base md:text-lg mb-8 text-white/80 drop-shadow-xl max-w-2xl">
            {hero.description}
          </p>

          {hero.cta_text && (
            <Link
              to={hero.cta_link || "/products"}
              className="inline-flex items-center space-x-2 bg-white text-forest px-8 py-3 rounded-full font-bold hover:bg-gray-50 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all duration-500 ease-in-out hover:-translate-y-1"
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
    <section className="relative py-20 bg-[#FDFBF9] overflow-hidden duration-500 ease-in-out">
      {/* Decorative Wave Background Pattern */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%2384A98C' fill-opacity='0.15' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 20px',
        }}
      />
      <div className="container relative z-10 mx-auto px-4">
        <h2 className="font-serif text-4xl font-bold text-center mb-16 text-gray-900 duration-500 ease-in-out">
          Explore Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.slug}`}
            className="group flex flex-col items-center duration-500 ease-in-out"
          >
            <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-[#FDFBF9] shadow-sm group-hover:shadow-lg transition-shadow duration-500 ease-in-out mb-4">
              <img
                src={category.image_url}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                onError={(event) => {
                  event.target.src = CATEGORY_FALLBACK_IMAGE;
                }}
              />
            </div>
            <h3 className="text-gray-900 text-sm font-bold uppercase tracking-wider text-center duration-500 ease-in-out">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
      </div>
    </section>
  );

  const renderFeaturedSection = () => (
    <section className="bg-[#F7F9F7] py-16 duration-500 ease-in-out">
      <div className="container mx-auto px-4">
        <div className="flex items-baseline justify-between mb-12 border-b border-gray-200 pb-4 duration-500 ease-in-out">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 duration-500 ease-in-out">Featured Products</h2>
          <Link
            to="/products"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 uppercase tracking-widest border-b border-transparent hover:border-gray-900 transition-all duration-500 ease-in-out"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 duration-500 ease-in-out">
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
              className="bg-white p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative duration-500 ease-in-out"
            >
              <Quote className="w-12 h-12 text-sage/20 absolute top-6 left-6 duration-500 ease-in-out" />
              <div className="relative z-10 mt-8">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className={`w-5 h-5 duration-500 ease-in-out ${
                        index < Math.floor(Number(testimonial.rating || 0))
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-lg leading-relaxed duration-500 ease-in-out">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4 duration-500 ease-in-out">
                  <img
                    src={testimonial.image_url || DEFAULT_AVATAR}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover duration-500 ease-in-out"
                    onError={(event) => {
                      event.target.src = DEFAULT_AVATAR;
                    }}
                  />
                  <div>
                    <p className="font-semibold text-gray-900 duration-500 ease-in-out">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600 duration-500 ease-in-out">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="scroll-smooth duration-500 ease-in-out">
      {renderHeroSection()}
      <TrustBadges />
      {renderCategoriesSection()}
      {renderFeaturedSection()}
      {renderTestimonialsSection()}
    </div>
  );
}
