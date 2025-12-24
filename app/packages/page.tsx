'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { TOUR_PACKAGES } from '@/lib/data/packages';
import PackageCard from '@/components/ui/PackageCard';

export default function PackagesPage() {
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'duration'>('price-low');
  const [showFilters, setShowFilters] = useState(false);

  const sortedPackages = useMemo(() => {
    const packages = [...TOUR_PACKAGES];
    
    switch (sortBy) {
      case 'price-low':
        return packages.sort((a, b) => a.priceNumeric - b.priceNumeric);
      case 'price-high':
        return packages.sort((a, b) => b.priceNumeric - a.priceNumeric);
      case 'duration':
        return packages.sort((a, b) => {
          const durationA = parseInt(a.duration);
          const durationB = parseInt(b.duration);
          return durationA - durationB;
        });
      default:
        return packages;
    }
  }, [sortBy]);

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[350px] bg-gradient-to-r from-primary via-primary to-primary-dark flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            Our Divine Yatra Packages
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl opacity-90 mb-6"
          >
            Experience the spiritual journey of a lifetime with our curated tours
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-8 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Expert Guides</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Comfortable Transport</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>24/7 Support</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Filters Bar */}
      <div className="bg-white border-b sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all md:hidden"
              >
                <Filter className="w-4 h-4" />
                <span className="font-medium">Filters</span>
              </button>
              
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white font-medium text-gray-700"
                >
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration">Duration</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
              <span className="text-sm font-semibold text-primary">
                {sortedPackages.length} {sortedPackages.length === 1 ? 'Package' : 'Packages'}
              </span>
            </div>
          </div>

          {/* Mobile Filters Dropdown */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 pt-4 border-t md:hidden"
            >
              <div className="flex flex-col gap-3">
                <span className="text-sm font-semibold text-gray-700">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                >
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration">Duration</option>
                </select>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Packages Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-xl p-6 mb-8 border-l-4 border-primary"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg mb-1">
                All Packages Include
              </h3>
              <p className="text-gray-600 text-sm">
                Professional guide, comfortable AC transport, temple entry fees, and 24/7 customer support. 
                Customize any package to suit your specific needs.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <PackageCard {...pkg} />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16 bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center border-2 border-primary/20"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We offer customized tour packages tailored to your preferences, group size, 
            and budget. Contact us to create your perfect spiritual journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/contact"
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center gap-2"
            >
              <span>Request Custom Package</span>
              <span>→</span>
            </a>
            <a
              href={`https://wa.me/919120081782?text=${encodeURIComponent('Hi! I need help choosing the right tour package.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-50 text-primary font-semibold px-8 py-4 rounded-lg transition-colors border-2 border-primary inline-flex items-center gap-2"
            >
              <span>Chat on WhatsApp</span>
              <span>💬</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
