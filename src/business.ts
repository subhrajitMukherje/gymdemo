/**
 * All business details live here — edit this one file to make the site yours.
 * IMPORTANT: replace the WhatsApp number, address and the Google rating with
 * your REAL values. The rating must be copied from your Google Business
 * profile — never invent it (see rating below).
 */

export const PROD_DOMAIN = 'your-domain.com'; // set to your real domain after publishing

export const business = {
  name: 'Iron Pulse Fitness',
  tagline: 'Real coaching. Real strength. First class free.',
  phoneDisplay: '+91 98765 43210',
  phoneE164: '+919876543210',
  whatsapp: '919876543210',
  address: '42 Station Road, Andheri West, Mumbai 400058',
  // Must be the real rating and review count from your Google Business profile.
  rating: { value: 4.8, count: 132 },
  hours: [
    { days: 'Mon – Fri', time: '5:30 AM – 10:00 PM' },
    { days: 'Saturday', time: '6:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '7:00 AM – 12:00 PM' },
  ],
};

export const mapsQuery = encodeURIComponent(`${business.name} ${business.address}`);
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const reviewsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export function waLink(message: string): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Batch = {
  id: string;
  name: string;
  days: string;
  time: string;
  spots: string;
  slot: 'morning' | 'evening' | 'weekend';
};

export const batches: Batch[] = [
  { id: 'strength-am', name: 'Strength Basics', days: 'Mon – Sat', time: '6:00 – 7:00 AM', spots: 'Filling fast', slot: 'morning' },
  { id: 'hiit-am', name: 'Morning HIIT', days: 'Mon – Sat', time: '7:30 – 8:30 AM', spots: '3 seats left', slot: 'morning' },
  { id: 'strength-pm', name: 'Evening Strength', days: 'Mon – Sat', time: '6:00 – 7:30 PM', spots: 'Open', slot: 'evening' },
  { id: 'power', name: 'Powerlifting Club', days: 'Mon · Wed · Fri', time: '8:00 – 9:00 PM', spots: 'Open', slot: 'evening' },
  { id: 'weekend-warrior', name: 'Weekend Warrior', days: 'Sat – Sun', time: '8:00 – 9:30 AM', spots: 'Filling fast', slot: 'weekend' },
  { id: 'sun-hiit', name: 'Sunday HIIT', days: 'Sunday', time: '9:00 – 10:00 AM', spots: 'Open', slot: 'weekend' },
];

export type Plan = {
  id: string;
  name: string;
  price: string;
  per: string;
  features: string[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '₹1,500',
    per: '/ month',
    features: ['Gym floor access', 'Any one batch', 'Body assessment every month'],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: '₹3,900',
    per: '/ 3 months',
    features: ['Everything in Monthly', 'All batches included', 'Personal diet plan', '1 free PT session'],
    popular: true,
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '₹12,000',
    per: '/ year',
    features: ['Everything in Quarterly', '4 PT sessions included', 'Free merch kit', 'Freeze up to 30 days'],
  },
];

export const coaches = [
  {
    name: 'Arjun Mehta',
    role: 'Head Coach · Strength',
    creds: 'NSCA-CSCS · 9 yrs',
    photo:
      'https://images.pexels.com/photos/32695885/pexels-photo-32695885.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop',
  },
  {
    name: 'Priya Nair',
    role: 'Coach · HIIT & Mobility',
    creds: 'ACE-CPT · 6 yrs',
    photo:
      'https://images.pexels.com/photos/31245340/pexels-photo-31245340.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop',
  },
  {
    name: 'Rohit Sharma',
    role: 'Coach · Powerlifting',
    creds: 'IPF Level 2 · 7 yrs',
    photo:
      'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop',
  },
];

export const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Barbell resting in the gym under moody lighting',
  },
  {
    src: 'https://images.pexels.com/photos/37677569/pexels-photo-37677569.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Group fitness class working on core strength',
  },
  {
    src: 'https://images.pexels.com/photos/2261481/pexels-photo-2261481.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Loaded barbell on the gym floor',
  },
  {
    src: 'https://images.pexels.com/photos/6339480/pexels-photo-6339480.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Members training with dumbbells',
  },
  {
    src: 'https://images.pexels.com/photos/949132/pexels-photo-949132.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Barbell and lifting belt ready for a heavy session',
  },
  {
    src: 'https://images.pexels.com/photos/8436610/pexels-photo-8436610.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Morning mobility class in session',
  },
];

export const faqs = [
  {
    q: 'What are the class timings?',
    a: 'Batches run from 6:00 AM to 9:00 PM on weekdays, with shorter hours on weekends. See the timetable above for exact slots — you can switch batches anytime.',
  },
  {
    q: 'Is there a free trial class?',
    a: 'Yes. Your first class is completely free — no card, no commitment. Just send us a WhatsApp message and we will book you into the batch that fits your schedule.',
  },
  {
    q: 'How much does membership cost?',
    a: 'Monthly is ₹1,500, Quarterly is ₹3,900 and Annual is ₹12,000. There are no joining fees and no hidden charges — everything is listed on the fee cards above.',
  },
  {
    q: 'Do I need any experience to join?',
    a: 'None at all. Every batch has a coach on the floor teaching form from scratch, and the Strength Basics batch is built for complete beginners.',
  },
  {
    q: 'What should I bring for my first class?',
    a: 'Just training shoes, a water bottle and a towel. We provide lockers, changing rooms and all equipment.',
  },
];
