import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = ({ settings }) => {
  const business = settings?.business || {};
  const contact = settings?.website?.contactInfo || {};

  const phone = contact.phone || business.phone || '+91 755 011 2122';
  const email = contact.email || business.email || 'riyancrackers@gmail.com';
  const address = contact.address || business.address || '11/61, Kumaran Nagar, 2nd Main Road, Chinmaya Nagar, Tamil Nadu, India';

  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={business.logo?.url || '/riyan-crackers-logo.png'} alt={business.name || 'Riyan Crackers'} className="h-20 object-contain mb-4" />
            <p className="text-sm text-text-secondary leading-relaxed">
              Your one-stop shop for premium quality crackers and fireworks.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Shop' },
                { to: '/diwali-savings-scheme', label: 'Diwali Savings Scheme' },
                { to: '/contact', label: 'Contact Us' },
                { to: '/my-orders', label: 'My Orders' },
                { to: '/safety', label: 'Safety Guidelines' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-text-secondary hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Policies</h4>
            <ul className="space-y-2">
              {[
                { to: '/terms', label: 'Terms & Conditions' },
                { to: '/privacy-policy', label: 'Privacy Policy' },
                { to: '/shipping-policy', label: 'Shipping Policy' },
                { to: '/cancellation-policy', label: 'Cancellation Policy' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-text-secondary hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <Phone size={14} className="text-primary flex-shrink-0" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-primary transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <Mail size={14} className="text-primary flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-primary transition-colors">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-text-secondary">
                <MapPin size={14} className="text-primary flex-shrink-0 mt-0.5" />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-sm text-text-secondary">
            © {new Date().getFullYear()} {business.name || 'Riyan Crackers'}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
