'use client';

import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Clock, Star, Check, X, MapPin, Calendar, Users, MessageCircle } from 'lucide-react';
import { TOUR_PACKAGES, COMPANY_INFO } from '@/lib/data/packages';

export default function PackageDetailPage({ params }: { params: { id: string } }) {
  const pkg = TOUR_PACKAGES.find((p) => p.id === params.id);

  if (!pkg) {
    notFound();
  }

  const handleWhatsAppBooking = () => {
    const message = `Hi! I'm interested in booking the "${pkg.title}" package.\n\nPrice: ${pkg.price}\nDuration: ${pkg.duration}\n\nPlease share more details.`;
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[400px] bg-gradient-to-r from-primary to-primary-dark"
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-end pb-12">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white"
          >
            {pkg.category && (
              <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm mb-4">
                {pkg.category}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{pkg.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{pkg.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span>{pkg.rating} Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>Braj Bhoomi</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
            >
              <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
            </motion.section>

            {/* Itinerary */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Detailed Itinerary</h2>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-primary/20" />
                
                <div className="space-y-8">
                  {pkg.itinerary.map((day, index) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-16"
                    >
                      {/* Day Number Circle */}
                      <div className="absolute left-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                        {day.day}
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-foreground mb-4">{day.title}</h3>
                        <ul className="space-y-3">
                          {day.activities.map((activity, actIndex) => (
                            <li key={actIndex} className="flex items-start gap-3 text-gray-600">
                              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* Inclusions & Exclusions */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Inclusions */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <Check className="w-6 h-6 text-green-600" />
                    What's Included
                  </h3>
                  <ul className="space-y-3">
                    {pkg.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <X className="w-6 h-6 text-red-600" />
                    What's Not Included
                  </h3>
                  <ul className="space-y-3">
                    {pkg.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600">
                        <X className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Sidebar - Booking Box */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-24 bg-white rounded-xl shadow-xl p-6 border-2 border-primary/20"
            >
              <div className="text-center mb-6">
                <div className="text-gray-600 text-sm mb-1">Starting from</div>
                <div className="text-4xl font-bold text-primary mb-2">{pkg.price}</div>
                <div className="text-gray-500 text-sm">Per person</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm">Duration</span>
                  </div>
                  <span className="font-semibold text-foreground">{pkg.duration}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Star className="w-5 h-5" />
                    <span className="text-sm">Rating</span>
                  </div>
                  <span className="font-semibold text-foreground">{pkg.rating}/5</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-5 h-5" />
                    <span className="text-sm">Group Size</span>
                  </div>
                  <span className="font-semibold text-foreground">Flexible</span>
                </div>
              </div>

              <button
                onClick={handleWhatsAppBooking}
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 group mb-4"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </button>

              <div className="text-center">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-primary hover:underline text-sm font-medium"
                >
                  Or call us: {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold text-foreground mb-3">Quick Features:</h4>
                <div className="flex flex-wrap gap-2">
                  {pkg.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Booking Button */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 z-50"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-2xl font-bold text-primary">{pkg.price}</div>
            <div className="text-sm text-gray-500">per person</div>
          </div>
          <button
            onClick={handleWhatsAppBooking}
            className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Book Now
          </button>
        </div>
      </motion.div>
    </div>
  );
}
