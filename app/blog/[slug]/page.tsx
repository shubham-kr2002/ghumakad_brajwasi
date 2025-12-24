'use client';

import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Share2, Clock } from 'lucide-react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  // Content for each blog post
  const getPostContent = () => {
    switch (post.slug) {
      case 'history-of-prem-mandir':
        return {
          readTime: '8 min read',
          sections: [
            {
              heading: 'Introduction',
              content: `Prem Mandir, which translates to "Temple of Divine Love," stands as one of Vrindavan's most magnificent modern architectural achievements. This stunning temple complex, completed in 2012, represents a harmonious blend of ancient spiritual wisdom and contemporary construction techniques.`,
            },
            {
              heading: 'The Vision of Jagadguru Kripalu Maharaj',
              content: `The temple was envisioned by Jagadguru Shri Kripalu Ji Maharaj (1922-2013), one of the five Jagadgurus (world teachers) and a renowned spiritual master. His vision was to create a space where devotees could experience the divine love of Radha-Krishna in a tangible, awe-inspiring environment.\n\nConstruction began in 2001 and took over a decade to complete, with thousands of skilled artisans working tirelessly to bring this magnificent vision to life.`,
            },
            {
              heading: 'Architectural Marvel',
              content: `Prem Mandir is built entirely with Italian marble, standing 125 feet tall and spreading across 54 acres. The temple showcases intricate carvings depicting the divine pastimes (leelas) of Radha-Krishna and Sita-Ram.\n\nKey architectural features include:\n\n• **84 Pillars**: Each pillar is uniquely carved with scenes from Krishna's life\n• **Marble Carvings**: Over 1,000 carved panels depicting various leelas\n• **Main Deities**: Beautiful idols of Radha-Krishna and Sita-Ram\n• **Light Show**: Spectacular evening illumination with changing colors\n• **Musical Fountains**: Synchronized water and light displays`,
            },
            {
              heading: 'The Evening Light Show',
              content: `One of the most captivating features of Prem Mandir is its evening light and sound show. As the sun sets, the temple transforms into a glowing jewel, with LED lights illuminating every intricate carving. The color-changing lights create a mystical atmosphere that leaves visitors spellbound.\n\nThe musical fountain show, synchronized with devotional songs, adds another dimension to the spiritual experience.`,
            },
            {
              heading: 'Spiritual Significance',
              content: `Beyond its physical beauty, Prem Mandir serves as a spiritual beacon. The temple's name itself reflects its purpose - to instill divine love (prem) in the hearts of visitors. The teachings of Jagadguru Kripalu Maharaj emphasize that true devotion stems from love, not fear or ritual.\n\nThe temple conducts regular aartis, kirtans, and spiritual discourses, making it a living center of bhakti (devotion).`,
            },
            {
              heading: 'Visiting Information',
              content: `**Timings:**\n• Summer: 5:30 AM - 12:00 PM, 4:30 PM - 9:30 PM\n• Winter: 5:30 AM - 12:00 PM, 4:00 PM - 9:00 PM\n\n**Light Show Timing:**\n• Summer: 7:30 PM - 8:30 PM\n• Winter: 7:00 PM - 8:00 PM\n\n**Entry:** Free for all\n\n**Dress Code:** Modest clothing required (shoulders and knees covered)\n\n**Photography:** Allowed outside, restricted inside the main temple`,
            },
            {
              heading: 'Tips for Visitors',
              content: `1. **Best Time to Visit**: Evening for the light show, but mornings are less crowded\n2. **Duration**: Allocate at least 2-3 hours for a complete experience\n3. **Footwear**: Must be removed at designated areas\n4. **Security**: Bags and electronic items need to be deposited\n5. **Accessibility**: Wheelchair accessible with ramps\n6. **Nearby Attractions**: Easily combinable with ISKCON Temple and Banke Bihari`,
            },
          ],
        };

      case 'best-time-banke-bihari':
        return {
          readTime: '6 min read',
          sections: [
            {
              heading: 'Introduction to Banke Bihari Temple',
              content: `The Banke Bihari Temple is the most revered shrine in Vrindavan, dedicated to Lord Krishna in his "Banke Bihari" form - the one with a bent posture playing the flute. The temple attracts millions of devotees annually, making timing crucial for a peaceful darshan.`,
            },
            {
              heading: 'Understanding the Temple Schedule',
              content: `Unlike most temples, Banke Bihari follows a unique darshan schedule with multiple sessions throughout the day. The temple closes and reopens several times, which can confuse first-time visitors.\n\n**Regular Darshan Timings:**\n• Morning: 7:45 AM - 12:00 PM\n• Afternoon Break: 12:00 PM - 5:30 PM\n• Evening: 5:30 PM - 9:30 PM\n\n**Winter Timings (October to March):**\n• Morning: 8:00 AM - 12:00 PM  \n• Evening: 4:30 PM - 9:00 PM`,
            },
            {
              heading: 'Best Times for Darshan',
              content: `**1. Early Morning (7:45 AM - 9:00 AM)**\nPros:\n• Least crowded period of the day\n• Peaceful atmosphere for meditation\n• Better photo opportunities\n• Cooler weather (especially in summer)\n\nCons:\n• Need to wake up early\n• Limited aarti participation\n\n**2. Mangla Aarti (Seasonal - 4:30 AM)**\nThis special early morning aarti is conducted only during certain festivals. It's an incredibly spiritual experience but requires advance planning.\n\n**3. Midweek Mornings (Tuesday-Thursday)**\nWeekdays, especially mid-week, see significantly fewer crowds compared to weekends and holidays.`,
            },
            {
              heading: 'Times to Avoid',
              content: `**Peak Crowding Periods:**\n• Weekends (Saturday-Sunday)\n• Festival days (Janmashtami, Holi, Radhashtami)\n• National holidays\n• Evening aartis (6:30 PM - 8:00 PM)\n• Noon to early evening (when temple reopens)\n\nDuring Janmashtami, the crowd can exceed 100,000+ devotees, making darshan nearly impossible.`,
            },
            {
              heading: 'Seasonal Considerations',
              content: `**Best Months to Visit:**\n\n**October to March (Winter)**\n• Pleasant weather (15°C - 25°C)\n• Comfortable for standing in queues\n• Multiple festivals to experience\n• Recommended: November-February\n\n**April to June (Summer)**\n• Very hot (35°C - 45°C)\n• Fewer crowds due to heat\n• Early morning visits essential\n• Carry water and sun protection\n\n**July to September (Monsoon)**\n• Unpredictable rainfall\n• Lush green surroundings\n• Janmashtami falls in this period\n• Need rain gear`,
            },
            {
              heading: 'Special Darshan Opportunities',
              content: `**Hindola Festival (July-August):**\nLord Krishna is placed on a decorated swing. Special evening darshans available.\n\n**Sharad Purnima (October):**\nAll-night celebrations with multiple darshan opportunities.\n\n**Radhashtami (September):**\nBirthday of Radha Rani - extremely crowded but spiritually significant.`,
            },
            {
              heading: 'Pro Tips for Best Experience',
              content: `1. **Arrive 30 minutes before opening** to be among the first devotees\n2. **Weekday mornings** offer the best balance of crowd and experience\n3. **Avoid full moon days** (Purnima) which attract extra crowds\n4. **Deposit bags early** at nearby shops (₹10-20)\n5. **Dress modestly** - no shorts, sleeveless tops\n6. **Skip phone/camera** inside to avoid security hassles\n7. **Combine with nearby temples** like Radha Vallabh (5 min walk)\n8. **Hire a local guide** for queue navigation during peak times`,
            },
            {
              heading: 'Quick Facts',
              content: `• **Average Darshan Time**: 2-5 minutes (curtain opens/closes frequently)\n• **Queue Wait**: 10 min (morning) to 2+ hours (festivals)\n• **Photography**: Prohibited inside\n• **Prasad**: Available at temple shop\n• **Wheelchair Access**: Difficult due to narrow lanes\n• **Parking**: Limited; use nearby paid lots (₹50-100)`,
            },
          ],
        };

      case 'govardhan-parikrama-guide':
        return {
          readTime: '12 min read',
          sections: [
            {
              heading: 'Introduction to Govardhan Parikrama',
              content: `Govardhan Parikrama is one of the most sacred pilgrimages in Vaishnavism, involving the circumambulation of the holy Govardhan Hill. This 21-kilometer spiritual journey commemorates Lord Krishna's lifting of Govardhan Hill to protect the residents of Vrindavan from Indra's wrath.`,
            },
            {
              heading: 'The Legend of Govardhan Hill',
              content: `According to ancient scriptures, when Lord Krishna was seven years old, he convinced the residents of Vrindavan to worship Govardhan Hill instead of Indra, the god of rain. Enraged by this, Indra unleashed torrential rains to flood the region.\n\nTo protect everyone, young Krishna lifted the entire Govardhan Hill on his little finger, providing shelter for seven days and nights. This leela (divine pastime) established Govardhan Hill as a sacred manifestation of Krishna himself.\n\nDevotees believe that performing parikrama around Govardhan is as beneficial as circumambulating Krishna himself.`,
            },
            {
              heading: 'Types of Parikrama',
              content: `**1. Paidal (Walking) Parikrama**\n• Distance: 21 kilometers (13 miles)\n• Duration: 4-7 hours depending on pace\n• Difficulty: Moderate\n• Best for: Devotees seeking spiritual merit\n\n**2. Mudrika (Stone) Parikrama**\n• Performed by lying down prostrate and placing stone markers\n• Duration: Several days to complete\n• Difficulty: Very challenging\n• Best for: Extreme devotees\n\n**3. Antaryami (Inner) Parikrama**\n• Closer to the hill base, through narrow paths\n• Distance: ~15 kilometers\n• Duration: 3-5 hours\n• Best for: Those seeking solitude\n\n**4. Vehicle Parikrama**\n• By car, auto, or e-rickshaw\n• Duration: 1-2 hours\n• Best for: Elderly or those with limited time`,
            },
            {
              heading: 'Complete Route and Key Stops',
              content: `**Starting Point: Mansi Ganga (Most Common)**\n\n**1. Mansi Ganga (0 km)**\n• Sacred lake created by Krishna's mind\n• Morning aarti worth witnessing\n• Facilities: Temples, shops, restrooms\n\n**2. Govinda Kund (2 km)**\n• Krishna bathed here after lifting Govardhan\n• Small temple complex\n\n**3. Punchari Ka Lautha (5 km)**\n• Believed to be the peak point Krishna lifted\n• Steep climb optional for panoramic views\n\n**4. Radha Kund (7 km)**\n• Most sacred pond in Vaishnavism\n• Major temple complex\n• Recommended: Take bath (changing rooms available)\n• Important food/rest stop\n\n**5. Kusuma Sarovar (9 km)**\n• Beautiful sandstone reservoir\n• Sunset point\n• Less crowded, peaceful atmosphere\n\n**6. Jatipura (12 km)**\n• Midway point\n• Basic food and water available\n\n**7. Goverdhan Town (15 km)**\n• Main township\n• Multiple restaurants and facilities\n• Daan Ghati temple\n\n**8. Mukharvinda (18 km)**\n• Represents Krishna's face\n• Small temple\n\n**9. Back to Mansi Ganga (21 km)**\n• Complete the circle\n• Final darshan and prasad`,
            },
            {
              heading: 'Best Time to Perform Parikrama',
              content: `**Ideal Months:**\n• **October to March**: Pleasant weather (15°C - 25°C)\n• **Best Months**: November, January, February\n\n**Special Occasions:**\n• **Govardhan Puja (Annakut)**: Day after Diwali - most auspicious but extremely crowded (lakhs of devotees)\n• **Kartik Month (Oct-Nov)**: Highly meritorious - entire month considered sacred\n• **Full Moon Days**: Extra spiritual benefit\n\n**Time of Day:**\n• **Early Morning Start (4-5 AM)**: Best for avoiding heat and crowds\n• **Evening Start (3-4 PM)**: Beautiful sunset at Kusuma Sarovar\n• **Overnight**: Under moonlight (full moon nights)\n\n**Avoid:**\n• Summer months (April-June): Extreme heat (40°C+)\n• Peak noon hours (12-3 PM)`,
            },
            {
              heading: 'Essential Preparation',
              content: `**Physical Preparation:**\n• Start light cardio 2 weeks before if unfit\n• Practice walking 5-10 km\n• Break in comfortable walking shoes\n\n**What to Carry:**\n\n**Must-Have:**\n• Comfortable walking shoes (not slippers)\n• Water bottle (1-2 liters)\n• Glucose/energy bars\n• Small towel\n• Sun hat/cap\n• Sunscreen (SPF 50+)\n• Small first-aid kit\n• Phone with GPS/maps\n• Emergency contacts\n• Small amount of cash\n\n**Recommended:**\n• Light backpack\n• Extra pair of socks\n• Portable phone charger\n• Wet wipes\n• Small umbrella (sun/rain)\n• Pain relief spray/balm\n\n**Optional:**\n• Prayer beads (mala)\n• Small prayer book\n• Camera (photography allowed)`,
            },
            {
              heading: 'Rules and Etiquette',
              content: `**Do's:**\n• Walk barefoot or in simple footwear (sandals)\n• Keep to the right side of the path\n• Chant mantras or stay silent in meditation\n• Help fellow pilgrims if needed\n• Carry your trash until you find a bin\n• Dress modestly (covered shoulders and knees)\n• Take breaks when needed\n\n**Don'ts:**\n• Don't use phones excessively\n• Avoid loud conversations\n• Don't litter\n• No smoking or alcohol\n• Don't skip taking prasad from Govardhan soil\n• Avoid leather items (belts, bags)\n• Don't turn back once started (complete the circle)`,
            },
            {
              heading: 'Food and Rest Points',
              content: `**Major Food Stops:**\n\n**Mansi Ganga:**\n• Multiple restaurants and snack shops\n• Pure vegetarian food\n• Lassi, pakoras, thalis available\n\n**Radha Kund:**\n• Best midway stop for proper meal\n• Clean restaurants with washrooms\n• Famous for peda (sweet)\n\n**Goverdhan Town:**\n• Maximum options\n• Street food to sit-down restaurants\n• ATM available\n\n**Throughout Route:**\n• Small chai stalls every 1-2 km\n• Lemon water vendors\n• Seasonal fruit sellers\n\n**Budget:** ₹200-500 for food/water entire parikrama`,
            },
            {
              heading: 'Safety and Health Tips',
              content: `**Health Considerations:**\n• Stay hydrated - drink water regularly\n• Don't overexert - take breaks\n• Recognize heat exhaustion signs (dizziness, nausea)\n• Blisters: Carry band-aids and apply early\n• Wear sunscreen and reapply\n\n**Safety Tips:**\n• Go in groups if possible\n• Inform someone about your parikrama plans\n• Keep phone charged\n• Follow the crowd during festivals\n• Be cautious of traffic in town areas\n• Keep valuables secured\n• Emergency number: 112 (India)\n\n**For Senior Citizens:**\n• Consider vehicle parikrama\n• Take frequent rests\n• Carry medications\n• Avoid extreme weather days`,
            },
            {
              heading: 'Spiritual Guidelines',
              content: `**Before Starting:**\n• Take bath and wear fresh clothes\n• Pray at Mansi Ganga\n• Set spiritual intention (sankalp)\n• Take darshan of deities\n\n**During Parikrama:**\n• Chant "Shri Govardhan Maharaj Ki Jai"\n• Or chant Hare Krishna mahamantra\n• Maintain a meditative state\n• Offer prayers at each major stop\n• Take Govardhan prasad (soil/stones) with devotion\n\n**After Completing:**\n• Thank Govardhan Maharaj\n• Offer donation at temple\n• Take final bath at Mansi Ganga\n• Share prasad with others`,
            },
            {
              heading: 'Practical Information',
              content: `**Reaching Govardhan:**\n• From Mathura: 25 km (1 hour)\n• From Vrindavan: 15 km (30 minutes)\n• From Delhi: 140 km (3-4 hours)\n• From Agra: 80 km (2 hours)\n\n**Local Transport:**\n• E-rickshaw: Full parikrama ₹300-500\n• Car: ₹800-1200\n• Shared auto: ₹50-100 per person\n\n**Accommodation:**\n• Vrindavan (15 km): Wide range of options\n• Mathura (25 km): More options\n• Goverdhan town: Limited guesthouses (₹500-2000)\n\n**Best Season:** October to March\n**Recommended Day:** Monday or Thursday (considered auspicious)\n**Ideal Start Time:** 5:00 AM - 6:00 AM`,
            },
          ],
        };

      default:
        return {
          readTime: '5 min read',
          sections: [],
        };
    }
  };

  const content = getPostContent();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-r from-primary to-primary-dark text-white py-16"
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{content.readTime}</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Blog Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-lg max-w-none"
        >
          {/* Featured Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden mb-8 shadow-xl">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="inline-block px-4 py-2 bg-white/95 backdrop-blur-sm text-primary text-sm font-semibold rounded-lg shadow-lg">
                {post.category}
              </span>
            </div>
          </div>

          {/* Post Content */}
          <div className="space-y-8">
            {content.sections.map((section, index) => (
              <motion.section
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
              >
                {section.heading && (
                  <h2 className="text-3xl font-bold text-foreground mb-4 border-b-2 border-primary/20 pb-2">
                    {section.heading}
                  </h2>
                )}
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </motion.section>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Experience This Journey?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Let us help you plan your perfect spiritual journey to Braj Bhoomi. 
              Contact us for customized tour packages.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/packages"
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                View Tour Packages
              </Link>
              <Link
                href="/contact"
                className="bg-white hover:bg-gray-50 text-primary font-semibold px-8 py-3 rounded-lg transition-colors border-2 border-primary"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </article>

      {/* Related Posts */}
      <div className="bg-gray-50 py-12 mt-12">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-foreground mb-6">More from Our Blog</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_POSTS.filter((p) => p.id !== post.id)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.slug}`}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 group"
                >
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
                    {relatedPost.category}
                  </span>
                  <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {relatedPost.title}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
