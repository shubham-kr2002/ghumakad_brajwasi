'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-[#FF9933]' : 'text-black'
              }`}
            >
              Ghumakad Brajwasi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors hover:text-[#FF9933] ${
                  isScrolled ? 'text-[#1A1A1A]' : 'text-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+919120081782"
              className="flex items-center space-x-2 bg-[#FF9933] text-white px-6 py-2.5 rounded-full hover:bg-[#E68A2E] transition-colors"
            >
              <Phone size={18} />
              <span>Book Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden transition-colors ${
              isScrolled ? 'text-[#1A1A1A]' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 bg-white border-t">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 text-[#1A1A1A] hover:text-[#FF9933] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+919120081782"
              className="flex items-center justify-center space-x-2 bg-[#FF9933] text-white px-6 py-3 rounded-full hover:bg-[#E68A2E] transition-colors mt-4"
            >
              <Phone size={18} />
              <span>Book Now</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
