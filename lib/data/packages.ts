export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  price: string;
  priceNumeric: number;
  image: string;
  rating: number;
  features: string[];
  category?: string;
  description: string;
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  inclusions: string[];
  exclusions: string[];
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'mathura-vrindavan-one-day',
    title: 'Mathura Vrindavan One Day Tour',
    duration: '1 Day',
    price: '₹2500',
    priceNumeric: 2500,
    image: '/images/packages/mathura-vrindavan.jpg',
    rating: 4.8,
    features: ['AC Car', 'Guide', 'Hotel'],
    description: 'Experience the divine beauty of Mathura and Vrindavan in a single day. Visit the birthplace of Lord Krishna and explore the sacred temples.',
    itinerary: [
      {
        day: 1,
        title: 'Mathura & Vrindavan Darshan',
        activities: [
          'Early morning pickup from your location',
          'Visit Krishna Janmabhoomi Temple, Mathura',
          'Dwarkadhish Temple darshan',
          'Lunch break (Satvik meal included)',
          'Visit Banke Bihari Temple, Vrindavan',
          'ISKCON Temple visit',
          'Prem Mandir evening darshan with light show',
          'Return to Delhi/Gurgaon'
        ]
      }
    ],
    inclusions: [
      'AC Car for entire journey',
      'Professional guide',
      'All temple entry fees',
      'Lunch (Satvik thali)',
      'Drinking water',
      'Parking charges'
    ],
    exclusions: [
      'Any personal expenses',
      'Tips to guide/driver',
      'Camera fees at temples',
      'Any meals not mentioned'
    ]
  },
  {
    id: 'same-day-agra-tour',
    title: 'Same Day Agra Tour',
    duration: '1 Day',
    price: '₹2500',
    priceNumeric: 2500,
    image: '/images/packages/agra-tour.jpg',
    rating: 4.8,
    features: ['AC Car', 'Guide', 'Hotel'],
    description: 'Witness the magnificent Taj Mahal and explore the historic Agra Fort in this comprehensive same-day tour.',
    itinerary: [
      {
        day: 1,
        title: 'Agra Heritage Tour',
        activities: [
          'Early morning pickup (6:00 AM)',
          'Drive to Agra via Yamuna Expressway',
          'Taj Mahal sunrise visit',
          'Breakfast at local restaurant',
          'Agra Fort exploration',
          'Mehtab Bagh visit (Taj view from river)',
          'Lunch at multi-cuisine restaurant',
          'Shopping at marble inlay workshops',
          'Return journey to Delhi'
        ]
      }
    ],
    inclusions: [
      'AC Car with fuel',
      'Expert guide',
      'Monument entry tickets',
      'Breakfast & Lunch',
      'Toll & parking charges',
      'Bottled water'
    ],
    exclusions: [
      'Any personal purchases',
      'Tips & gratuities',
      'Camera fees',
      'Any other meals'
    ]
  },
  {
    id: 'mathura-vrindavan-two-days',
    title: '2 Days Mathura Vrindavan Tour',
    duration: '2 Days / 1 Night',
    price: '₹4500',
    priceNumeric: 4500,
    image: '/images/packages/mathura-vrindavan-2days.jpg',
    rating: 4.8,
    features: ['AC Car', 'Guide', 'Hotel'],
    description: 'Immerse yourself in the spiritual aura of Braj Bhoomi with our comprehensive 2-day package covering all major temples and holy sites.',
    itinerary: [
      {
        day: 1,
        title: 'Mathura Darshan',
        activities: [
          'Pickup from Delhi/Gurgaon',
          'Visit Krishna Janmabhoomi Temple',
          'Dwarkadhish Temple darshan',
          'Vishram Ghat aarti',
          'Check-in to hotel',
          'Evening Yamuna aarti',
          'Overnight stay in Mathura'
        ]
      },
      {
        day: 2,
        title: 'Vrindavan Temple Tour',
        activities: [
          'Early morning Mangla aarti at Banke Bihari',
          'Breakfast at hotel',
          'ISKCON Temple visit',
          'Prem Mandir darshan',
          'Radha Vallabh Temple',
          'Nidhivan visit',
          'Lunch (Satvik meal)',
          'Return journey to Delhi'
        ]
      }
    ],
    inclusions: [
      'AC accommodation (3-star hotel)',
      'All meals (breakfast, lunch, dinner)',
      'AC Car for all transfers',
      'Professional guide',
      'All temple entry fees',
      'Aarti arrangements'
    ],
    exclusions: [
      'Any personal expenses',
      'Tips to guide/driver',
      'Camera fees',
      'Travel insurance'
    ]
  },
  {
    id: 'braj-chaurasi-kos-yatra',
    title: 'Braj Chaurasi Kos Yatra',
    duration: '7 Days / 6 Nights',
    price: '₹15000',
    priceNumeric: 15000,
    image: '/images/packages/braj-yatra.jpg',
    rating: 4.8,
    features: ['AC Car', 'Guide', 'Hotel'],
    category: 'Special',
    description: 'Complete the sacred 84 Kos parikrama of Braj Bhoomi. Visit all 84 villages associated with Lord Krishna\'s divine pastimes.',
    itinerary: [
      {
        day: 1,
        title: 'Mathura - Starting Point',
        activities: [
          'Arrival and check-in',
          'Krishna Janmabhoomi darshan',
          'Vishram Ghat aarti',
          'Orientation about the yatra'
        ]
      },
      {
        day: 2,
        title: 'Vrindavan Circuit',
        activities: [
          'Visit all major temples in Vrindavan',
          'Banke Bihari, ISKCON, Prem Mandir',
          'Seva Kunj and Nidhivan',
          'Evening aarti at Yamuna'
        ]
      },
      {
        day: 3,
        title: 'Govardhan Parikrama',
        activities: [
          'Complete Govardhan Hill parikrama',
          'Mansi Ganga darshan',
          'Kusum Sarovar visit',
          'Radha Kund and Shyam Kund'
        ]
      },
      {
        day: 4,
        title: 'Barsana & Nandgaon',
        activities: [
          'Radha Rani Temple, Barsana',
          'Prem Sarovar darshan',
          'Nandgaon - Nanda Bhavan',
          'Mor Kutir visit'
        ]
      },
      {
        day: 5,
        title: 'Gokul & Mahavan',
        activities: [
          'Gokul - Brahmanand Ghat',
          'Raman Reti darshan',
          'Mahavan - Nanda Bhavan ruins',
          'Chinta Haran temple'
        ]
      },
      {
        day: 6,
        title: 'Bhandirvan & Villages',
        activities: [
          'Bhandirvan forest',
          'Daoji Temple',
          'Various Braj villages',
          'Local cultural experiences'
        ]
      },
      {
        day: 7,
        title: 'Completion & Return',
        activities: [
          'Final darshan at Janmabhoomi',
          'Yatra completion ceremony',
          'Return journey'
        ]
      }
    ],
    inclusions: [
      'Comfortable AC accommodation',
      'All meals (breakfast, lunch, dinner)',
      'AC transportation',
      'Experienced spiritual guide',
      'All temple entry fees',
      'Yatra completion certificate',
      'Group aarti arrangements'
    ],
    exclusions: [
      'Personal expenses',
      'Tips and donations',
      'Camera fees',
      'Travel insurance',
      'Any items not mentioned'
    ]
  },
  {
    id: 'delhi-mathura-drop',
    title: 'Delhi to Mathura Drop',
    duration: '3-4 Hours',
    price: '₹1500',
    priceNumeric: 1500,
    image: '/images/packages/delhi-mathura.jpg',
    rating: 4.8,
    features: ['AC Car', 'Guide', 'Hotel'],
    description: 'Comfortable one-way transfer service from Delhi to Mathura/Vrindavan with experienced drivers.',
    itinerary: [
      {
        day: 1,
        title: 'Comfortable Transfer',
        activities: [
          'Pickup from your Delhi/Gurgaon location',
          'Comfortable journey via Yamuna Expressway',
          'Drop at your desired location in Mathura/Vrindavan',
          'Optional: Brief temple stop en route'
        ]
      }
    ],
    inclusions: [
      'AC Car with fuel',
      'Experienced driver',
      'Toll charges',
      'Parking fees',
      'Bottled water'
    ],
    exclusions: [
      'Return journey',
      'Temple entry fees',
      'Guide services',
      'Meals',
      'Tips to driver'
    ]
  },
];

// Company Information
export const COMPANY_INFO = {
  name: 'Ghumakad Brajwasi',
  tagline: 'Experience the Divine Braj',
  phone: '+91 9120081782',
  whatsapp: '+91 9120081782',
  email: 'info@ghumkadbrajwasi.com',
  address: '14 B, N-5, DLF Phase 2, Gurugram, Haryana 122002',
  location: {
    city: 'Vrindavan',
    state: 'Uttar Pradesh',
    country: 'India',
  },
  socialMedia: {
    facebook: 'https://www.facebook.com/ghumakadbrajwasi',
    instagram: 'https://www.instagram.com/ghumakadbrajwasi',
    twitter: 'https://twitter.com/ghumakadbrajwasi',
    youtube: 'https://www.youtube.com/ghumakadbrajwasi',
  },
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224357.2993739735!2d77.25869842890625!3d27.581156900000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39736cfedbc5fe79%3A0xa7c7d2a32e37e0ec!2sVrindavan%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin',
};
