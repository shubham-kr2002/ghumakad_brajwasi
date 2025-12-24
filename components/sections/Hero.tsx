'use client';

import { Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Hero() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('Delhi');

  const handleSearchTours = () => {
    const phoneNumber = '919120081782';
    let message = 'Hi, I want to book a spiritual tour to Braj Bhoomi.';
    
    if (selectedDate) {
      const formattedDate = new Date(selectedDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
      message += ` I want a trip on ${formattedDate}. Is it available?`;
    } else {
      message += ' Please help me with available dates.';
    }
    
    if (selectedLocation && selectedLocation !== 'Other') {
      message += ` My pickup location is ${selectedLocation}.`;
    }
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 z-10" />
        <img
          src="/images/hero-bg.jpg"
          alt="Mathura Vrindavan"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Experience the <span className="text-[#FF9933]">Divine Braj</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            Embark on a spiritual journey through Mathura, Vrindavan, and the sacred lands of Braj
          </p>
        </motion.div>

        {/* Search Bar Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              {/* Date Picker */}
              <div className="flex items-center bg-[#FAFAFA] rounded-xl px-4 py-3 border-2 border-transparent focus-within:border-[#FF9933] transition-colors">
                <Calendar className="text-[#FF9933] mr-3" size={24} />
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground block">Select Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-transparent outline-none text-foreground font-medium"
                    placeholder="Choose your travel date"
                  />
                </div>
              </div>

              {/* Location Picker */}
              <div className="flex items-center bg-[#FAFAFA] rounded-xl px-4 py-3 border-2 border-transparent focus-within:border-[#FF9933] transition-colors">
                <MapPin className="text-[#FF9933] mr-3" size={24} />
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground block">Pickup Location</label>
                  <select 
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-transparent outline-none text-foreground font-medium"
                  >
                    <option>Delhi</option>
                    <option>Gurgaon</option>
                    <option>Noida</option>
                    <option>Mathura</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            <button 
              onClick={handleSearchTours}
              className="w-full bg-[#FF9933] hover:bg-[#E68A2E] text-white font-bold py-4 rounded-xl transition-colors shadow-lg"
            >
              Search Tours
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
