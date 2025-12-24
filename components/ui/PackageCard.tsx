'use client';

import { useState } from 'react';
import { Clock, Star, MessageCircle, X, Car, Users, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TourPackage } from '@/lib/data/packages';

type PackageCardProps = TourPackage;

export default function PackageCard(pkg: PackageCardProps) {
  const [showModal, setShowModal] = useState(false);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in the "${pkg.title}" tour package. Can you provide more details?`
    );
    window.open(`https://wa.me/919120081782?text=${message}`, '_blank');
  };

  return (
    <>
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {pkg.category && (
            <div className="absolute top-4 right-4 bg-[#FF9933] text-white px-4 py-1 rounded-full text-sm font-semibold">
              {pkg.category}
            </div>
          )}
          {/* Overlay Badge */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <div className="flex items-center text-white">
              <Star className="text-yellow-400 fill-yellow-400 mr-1" size={18} />
              <span className="font-semibold">{pkg.rating}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-3 text-foreground">{pkg.title}</h3>
          
          <div className="flex items-center text-muted-foreground mb-4">
            <Clock size={18} className="mr-2" />
            <span>{pkg.duration}</span>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {pkg.features.map((feature, index) => (
              <span
                key={index}
                className="bg-[#FAFAFA] text-muted-foreground px-3 py-1 rounded-full text-sm"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Price and Actions */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <p className="text-sm text-muted-foreground">Starting from</p>
              <p className="text-2xl font-bold text-[#FF9933]">{pkg.price}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-[#FF9933] hover:bg-[#E68A2E] text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Quick View
            </button>
            <button
              onClick={handleWhatsApp}
              className="bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative h-64">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
                {pkg.category && (
                  <div className="absolute top-4 left-4 bg-[#FF9933] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {pkg.category}
                  </div>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-8">
                <h2 className="text-3xl font-bold mb-4">{pkg.title}</h2>
                
                <div className="flex items-center gap-4 mb-6 text-muted-foreground">
                  <div className="flex items-center">
                    <Clock size={20} className="mr-2 text-[#FF9933]" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="text-yellow-400 fill-yellow-400 mr-1" size={20} />
                    <span className="font-semibold">{pkg.rating}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3">Package Includes:</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center">
                      <Car className="text-[#FF9933] mr-2" size={20} />
                      <span>AC Car</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="text-[#FF9933] mr-2" size={20} />
                      <span>Expert Guide</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="text-[#FF9933] mr-2" size={20} />
                      <span>All Transfers</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FAFAFA] rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Starting from</p>
                      <p className="text-3xl font-bold text-[#FF9933]">{pkg.price}</p>
                      <p className="text-xs text-muted-foreground mt-1">per person</p>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={handleWhatsApp}
                    className="bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    WhatsApp Enquiry
                  </button>
                  <a
                    href="tel:+919120081782"
                    className="bg-[#FF9933] hover:bg-[#E68A2E] text-white font-semibold py-4 rounded-xl transition-colors text-center"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
