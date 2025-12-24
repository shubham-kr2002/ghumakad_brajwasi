'use client';

import { motion } from 'framer-motion';
import { Shield, Headphones, Award } from 'lucide-react';

export default function TrustSection() {
  const trustBadges = [
    {
      icon: Shield,
      title: 'Verified by Vrindavan Packages',
      description: 'Certified and trusted tour operator',
    },
    {
      icon: Headphones,
      title: '24/7 Customer Support',
      description: 'Always here to help you',
    },
    {
      icon: Award,
      title: '1000+ Happy Travelers',
      description: 'Rated 4.8/5 on Google Reviews',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-[#FF9933]/10 to-[#FFB366]/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9933]/10 rounded-full mb-4">
                <badge.icon className="text-[#FF9933]" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">{badge.title}</h3>
              <p className="text-muted-foreground">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
