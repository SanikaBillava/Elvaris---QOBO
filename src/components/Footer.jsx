import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { COMPANY_NAME } from '../constants';

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-green-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-serif text-xl mb-4">
              {settings?.site_name || COMPANY_NAME}
            </h3>
            <p className="text-sm mb-4">
              Premium natural cosmetics crafted from pure ingredients for your beauty and wellness.
            </p>

            <div className="flex space-x-4">
              {settings?.social_facebook && (
                <a
                  href={settings.social_facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {settings?.social_instagram && (
                <a
                  href={settings.social_instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {settings?.social_twitter && (
                <a
                  href={settings.social_twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block hover:text-white hover:underline hover:decoration-green-300">
                Home
              </Link>
              <Link to="/products" className="block hover:text-white hover:underline hover:decoration-green-300">
                Products
              </Link>
              <Link to="/cart" className="block hover:text-white hover:underline hover:decoration-green-300">
                Cart
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <div className="space-y-2">
              <Link to="/products?category=shampoo" className="block hover:text-white hover:underline hover:decoration-green-300">
                Shampoo
              </Link>
              <Link to="/products?category=serum" className="block hover:text-white hover:underline hover:decoration-green-300">
                Serum
              </Link>
              <Link to="/products?category=skincare" className="block hover:text-white hover:underline hover:decoration-green-300">
                Skincare
              </Link>
              <Link to="/products?category=haircare" className="block hover:text-white hover:underline hover:decoration-green-300">
                Haircare
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-2">
              {settings?.contact_phone && (
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="flex items-center space-x-2 hover:text-white hover:underline hover:decoration-green-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>{settings.contact_phone}</span>
                </a>
              )}

              {settings?.contact_email && (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="flex items-center space-x-2 hover:text-white hover:underline hover:decoration-green-300"
                >
                  <Mail className="w-4 h-4" />
                  <span>{settings.contact_email}</span>
                </a>
              )}

              {settings?.address && (
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-1" />
                  <span className="text-sm">{settings.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>Made with ❤️ by QOBO</p>
        </div>
      </div>
    </footer>
  );
}
