import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote, Play } from "lucide-react";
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
  const [videos, setVideos] = useState([]);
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

      try {
        const videosRes = await api.videos.getAll();
        if (videosRes?.success && videosRes.data && videosRes.data.length > 0) {
          setVideos(videosRes.data);
        } else {
          // Dummy data for design visualization until backend is populated
          setVideos([
            { id: 1, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Vitamin C Serum' },
            { id: 2, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Shahi Ubtan Face Wash' },
            { id: 3, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Advanced Hair Serum' },
            { id: 4, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Matte Sunscreen' },
          ]);
        }
      } catch (err) {
        setVideos([
          { id: 1, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Vitamin C Serum' },
          { id: 2, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Shahi Ubtan Face Wash' },
          { id: 3, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Advanced Hair Serum' },
          { id: 4, video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', product_name: 'Matte Sunscreen' },
        ]);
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
    <section className="relative py-16 bg-white overflow-hidden duration-500 ease-in-out">
      {/* Decorative Wave Background Pattern */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%2384A98C' fill-opacity='0.25' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 20px',
        }}
      />
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-[10px] font-bold text-[#C5A371] uppercase tracking-[0.25em] mb-2">Our Collections</p>
          <h2 className="font-sans text-2xl md:text-3xl font-light text-gray-900">
            Shop By <span className="font-serif italic text-[#C5A371]">Category</span>
          </h2>
        </div>
        
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-8 md:gap-16 px-4 pb-8 pt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] before:content-[''] before:m-auto after:content-[''] after:m-auto">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.slug}`}
            className="group flex flex-col items-center flex-shrink-0 snap-center duration-500 ease-in-out w-28 md:w-36"
          >
            <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full p-1.5 mb-4 border border-[#C5A371]/30 group-hover:border-[#C5A371] transition-colors duration-500">
              <div className="w-full h-full rounded-full overflow-hidden shadow-sm group-hover:shadow-[0_10px_20px_rgba(197,163,113,0.3)] transition-shadow duration-500 ease-in-out relative">
                <img
                  src={category.image_url}
                  alt={category.name}
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                  onError={(event) => {
                    event.target.src = CATEGORY_FALLBACK_IMAGE;
                  }}
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>
            
            <h3 className="text-gray-900 text-xs md:text-sm font-bold uppercase tracking-wider text-center group-hover:text-[#2D5A27] transition-colors duration-300">
              {category.name}
            </h3>
            <p className="text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-widest mt-1 group-hover:text-[#C5A371] transition-colors duration-300">
              Explore Range
            </p>
          </Link>
        ))}
          </div>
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

  const renderVideosSection = () => {
    if (!videos || videos.length === 0) return null;

    return (
      <section className="relative py-20 bg-[#FDFBF9] overflow-hidden duration-500 ease-in-out">
        {/* Developer Note: Admin should be able to upload MP4 files or paste YouTube/Instagram links via the Admin Panel to populate this videos array. */}
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-[#C5A371] text-3xl md:text-5xl font-bold mb-4">See the Glow</h2>
            <p className="text-lg md:text-xl text-gray-700 uppercase tracking-widest font-medium">Real Results, Real People</p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:grid md:grid-cols-4 lg:grid-cols-5 md:gap-6 px-4 pb-8 pt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {videos.map((video) => (
              <div 
                key={video.id} 
                className="relative group w-64 md:w-full flex-shrink-0 snap-center rounded-3xl overflow-hidden shadow-lg aspect-[9/16] bg-black duration-500 ease-in-out cursor-pointer"
                onMouseEnter={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.play();
                }}
                onMouseLeave={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) {
                    vid.pause();
                    vid.currentTime = 0;
                  }
                }}
              >
                <video 
                  src={video.video_url} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  muted 
                  loop 
                  playsInline
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
                
                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                </div>

                {/* Glassmorphism Product Name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-3 text-center shadow-sm transition-all duration-300 group-hover:bg-white/30">
                    <p className="text-white text-sm font-semibold truncate">{video.product_name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a href="#" className="inline-block text-sm font-medium text-gray-600 hover:text-gray-900 uppercase tracking-widest border-b border-gray-400 hover:border-gray-900 transition-all duration-300 pb-1">
              Follow us on Instagram
            </a>
          </div>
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
      {renderVideosSection()}
      {renderTestimonialsSection()}
    </div>
  );
}
