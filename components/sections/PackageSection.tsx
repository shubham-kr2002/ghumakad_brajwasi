'use client';

import { motion } from 'framer-motion';
import { Sparkles, MapPin, Clock } from 'lucide-react';
import { TOUR_PACKAGES } from '@/lib/data/packages';
import PackageCard from '@/components/ui/PackageCard';

export default function PackageSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6"
          >
            <Sparkles className="w-8 h-8 text-primary" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Popular <span className="text-primary">Tour Packages</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Choose from our carefully curated spiritual journeys designed to immerse you 
            in the divine beauty of Braj Bhoomi
          </p>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Local Expertise</h3>
              <p className="text-sm text-gray-600">Authentic Brajwasi guides</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Flexible Timing</h3>
              <p className="text-sm text-gray-600">Customize your schedule</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🙏</span>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Spiritual Focus</h3>
              <p className="text-sm text-gray-600">Devotion-centered tours</p>
            </div>
          </div>
        </motion.div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {TOUR_PACKAGES.slice(0, 6).map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PackageCard {...pkg} />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center border-2 border-primary/20"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Explore More Spiritual Journeys
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Discover all our tour packages, from one-day visits to complete 84 Kos Yatra. 
            Each journey is crafted with devotion and care.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/packages"
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg inline-flex items-center gap-2 group"
            >
              <span>View All Packages</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="/contact"
              className="bg-white hover:bg-gray-50 text-primary font-semibold px-8 py-4 rounded-lg transition-colors border-2 border-primary"
            >
              Custom Package Request
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
