'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';
import { COMPANY_INFO } from '@/lib/data/packages';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <h3 className="text-2xl font-bold text-primary">Ghumakad Brajwasi</h3>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-4">
              Gateway to Braj. Experience the divine land of Lord Krishna with authentic local guidance and comfortable travel.
            </p>
            <p className="text-sm text-gray-500">
              Your trusted partner for spiritual journeys since 2015.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-primary transition-colors inline-block"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div className="text-gray-400 text-sm leading-relaxed">
                  <div>{COMPANY_INFO.address}</div>
                  <div className="mt-1">Vrindavan, Uttar Pradesh</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                  <div className="text-xs text-gray-500 mt-1">Available 24/7</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-gray-400 hover:text-primary transition-colors text-sm"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Follow Us</h4>
            <p className="text-gray-400 text-sm mb-4">
              Stay connected for updates, travel tips, and spiritual insights.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href={COMPANY_INFO.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href={COMPANY_INFO.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>
              © {new Date().getFullYear()} Ghumakad Brajwasi. All rights reserved.
            </p>
            <p className="flex items-center gap-2">
              Designed with <span className="text-primary">♥</span> Devotion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
