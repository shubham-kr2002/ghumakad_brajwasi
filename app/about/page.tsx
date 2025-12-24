'use client';

import { motion } from 'framer-motion';
import { Heart, Users, Shield, Award, MapPin, Utensils } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: MapPin,
      title: 'Local Expertise',
      description: 'Born and raised in Braj, we know every temple, every ghat, and every divine story that makes this land sacred.',
    },
    {
      icon: Utensils,
      title: 'Satvik Food',
      description: 'Pure vegetarian meals prepared with devotion. We understand the spiritual significance of satvik food in your yatra.',
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Well-maintained vehicles, experienced drivers, and 24/7 support ensure your journey is safe and comfortable.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[400px] bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            About Ghumakad Brajwasi
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl opacity-90"
          >
            Bringing you closer to the divine land of Braj
          </motion.p>
        </div>
      </motion.div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We believe that every soul deserves to experience the divine love of Braj Bhoomi. As lifelong residents 
            of this sacred land, we've dedicated ourselves to making spiritual journeys accessible, comfortable, 
            and truly transformative. Our mission is to be more than tour operators – we are your companions on a 
            path to spiritual awakening.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-16 border border-gray-100"
        >
          <h3 className="text-3xl font-bold text-foreground mb-6">Our Story</h3>
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>
              Ghumakad Brajwasi was born from a simple observation: many pilgrims visiting Mathura and Vrindavan 
              missed the deeper spiritual experience because they didn't have local guidance. They visited the famous 
              temples but never heard the stories that make each stone, each tree, and each ghat come alive with 
              Krishna's divine pastimes.
            </p>
            <p>
              We started with just one car and one guide – sharing our ancestral knowledge of Braj with families 
              who came seeking Lord Krishna. Today, we serve hundreds of yatris every year, but our approach remains 
              the same: personal, authentic, and rooted in devotion.
            </p>
            <p>
              Every member of our team is a Brajwasi – someone who has grown up listening to tales of Radha-Krishna, 
              someone who knows which temple holds the most powerful morning aarti, and which ghat offers the most 
              serene evening darshan. This isn't just our business; this is our heritage, and we share it with you 
              as family.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-gray-600 text-lg">What makes us different from other tour operators</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '1000+', label: 'Happy Yatris' },
            { number: '50+', label: 'Temple Visits' },
            { number: '10+', label: 'Years Experience' },
            { number: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
              Our team of experienced guides and drivers are all native Brajwasis, passionate about sharing 
              the spiritual heritage of this sacred land. Each member brings years of experience and deep 
              devotion to ensure your yatra is memorable.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary rounded-full">
              <Award className="w-5 h-5" />
              <span className="font-semibold">All guides certified & experienced</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
