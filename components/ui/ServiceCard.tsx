'use client';

import { motion } from 'framer-motion';
import { MessageCircle, LucideIcon } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/packages';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  const handleEnquire = () => {
    const message = `Hi! I need more information about "${title}" service.\n\nPlease share details and pricing.`;
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
    >
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      
      <h3 className="text-2xl font-bold text-foreground mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
      
      <button
        onClick={handleEnquire}
        className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 group"
      >
        <MessageCircle className="w-5 h-5" />
        Enquire Now
      </button>
    </motion.div>
  );
}
