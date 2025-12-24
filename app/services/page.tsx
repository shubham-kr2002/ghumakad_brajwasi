'use client';

import { motion } from 'framer-motion';
import { SERVICES_DATA } from '@/lib/data';
import ServiceCard from '@/components/ui/ServiceCard';

export default function ServicesPage() {
  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-r from-primary to-primary-dark text-white py-20"
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            More Than Just Tours
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl opacity-90 max-w-2xl mx-auto"
          >
            Comprehensive travel services designed to make your spiritual journey seamless and memorable
          </motion.p>
        </div>
      </motion.div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-12"
        >
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We offer a complete range of services to ensure your pilgrimage is comfortable, 
            hassle-free, and truly spiritual. From transportation to accommodations, we've got you covered.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need a Custom Service?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Have specific requirements? We offer customized packages tailored to your needs. 
            Contact us and let's plan your perfect spiritual journey together.
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Contact Us Now
          </a>
        </motion.div>
      </div>
    </div>
  );
}
