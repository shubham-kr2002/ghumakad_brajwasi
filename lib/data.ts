import { Bus, Bed, Star, Car, LucideIcon } from 'lucide-react';

// Navigation Links
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/packages', label: 'Packages' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

// Services Data
export interface ServiceItem {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'luxury-tempo-traveller',
    title: 'Luxury Tempo Traveller',
    icon: Bus,
    description: 'Comfortable and spacious AC tempo travellers for group travel. Perfect for family pilgrimages with premium seating and ample luggage space.',
  },
  {
    id: 'hotel-ashram-booking',
    title: 'Hotel & Ashram Booking',
    icon: Bed,
    description: 'Handpicked accommodations near major temples. From luxury hotels to authentic ashrams, we ensure clean, safe, and spiritual stays.',
  },
  {
    id: 'vip-darshan',
    title: 'VIP Darshan Assistance',
    icon: Star,
    description: 'Skip the queues with our VIP darshan arrangements. Experience divine blessings without the wait at major temples.',
  },
  {
    id: 'airport-pickup',
    title: 'Airport Pickup/Drop',
    icon: Car,
    description: 'Hassle-free transfers from Delhi, Agra, or other airports. Professional drivers ensure you reach your destination comfortably.',
  },
];

// Blog Posts
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  slug: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'History of Prem Mandir: A Modern Marvel',
    excerpt: 'Discover the fascinating story behind Vrindavan\'s newest architectural wonder. Built by Jagadguru Kripalu Maharaj, Prem Mandir stands as a testament to divine love.',
    image: './history-prem-mandir.jpg',
    date: 'December 15, 2024',
    category: 'Temples',
    slug: 'history-of-prem-mandir',
  },
  {
    id: '2',
    title: 'Best Time to Visit Banke Bihari Temple',
    excerpt: 'Learn the optimal times for darshan at the most popular temple in Vrindavan. Avoid crowds and experience the divine energy at its peak during these special hours.',
    image: './best-time-to-visit.webp',
    date: 'December 10, 2024',
    category: 'Travel Tips',
    slug: 'best-time-banke-bihari',
  },
  {
    id: '3',
    title: 'Govardhan Parikrama: A Complete Guide',
    excerpt: 'Everything you need to know about the sacred 21km circumambulation of Govardhan Hill. From preparation tips to spiritual significance, we cover it all.',
    image: './govardhan-prikarama.jpg',
    date: 'December 5, 2024',
    category: 'Pilgrimage',
    slug: 'govardhan-parikrama-guide',
  },
];
