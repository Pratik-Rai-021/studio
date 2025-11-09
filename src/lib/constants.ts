
export type Service = {
  id: string;
  title: string;
  description: string;
  imageId: string;
};

export const SERVICES: Service[] = [
  {
    id: 'venue-decor',
    title: 'Venue & Decor',
    description: 'Stunning venues, tents, floral arrangements, and lighting.',
    imageId: 'service-venue',
  },
  {
    id: 'entertainment',
    title: 'Entertainment',
    description: 'DJs, live bands, anchors, and traditional performers to light up your event.',
    imageId: 'service-entertainment',
  },
  {
    id: 'catering',
    title: 'Catering & Food',
    description: 'Delicious multi-cuisine packages, live counters, and dessert stalls.',
    imageId: 'service-catering',
  },
  {
    id: 'media',
    title: 'Media & Coverage',
    description: 'Capture every moment with professional photographers and videographers.',
    imageId: 'service-photography',
  },
  {
    id: 'beauty-styling',
    title: 'Beauty & Styling',
    description: 'Expert bridal makeup, groom styling, and mehendi artists.',
    imageId: 'service-beauty',
  },
  {
    id: 'logistics',
    title: 'Logistics & Rentals',
    description: 'Car rentals, power backup, and furniture for a seamless event.',
    imageId: 'service-logistics',
  },
];

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  imageId: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah L.',
    title: 'Wedding Planner',
    quote:
      "EventDeck made finding the perfect caterer for my client's wedding a breeze. The platform is intuitive and the vendor quality is exceptional. Highly recommended!",
    imageId: 'testimonial-1',
  },
  {
    name: 'Mike R.',
    title: 'Corporate Event Manager',
    quote:
      'I use EventDeck for all our company events. The AI concierge is a game-changer for finding vendors that fit our specific needs and budget. It saves me hours of work.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Emily C.',
    title: 'Birthday Party Host',
    quote:
      "Planning my son's birthday was so much easier with EventDeck. I found an amazing DJ and a bouncy castle vendor in minutes. The booking process was seamless.",
    imageId: 'testimonial-3',
  },
];

export type FaqItem = {
    value: string;
    question: string;
    answer: string;
};

export const FAQS: FaqItem[] = [
    {
        value: 'item-1',
        question: 'How do I book a vendor?',
        answer: 'You can browse categories or search for specific vendors. Once you find a vendor you like, you can check their availability and book them directly through our platform by paying a partial amount.'
    },
    {
        value: 'item-2',
        question: 'What is the cancellation policy?',
        answer: 'You can cancel within 24 hours of booking for a full refund. After 24 hours, cancellations are subject to vendor and admin approval. Please refer to our Terms & Conditions for more details.'
    },
    {
        value: 'item-3',
        question: 'How does call masking work?',
        answer: 'To protect your privacy, we use temporary, masked phone numbers for communication between you and the vendor. Your real phone number is never shared.'
    },
    {
        value: 'item-4',
        question: 'What happens if a vendor causes damage?',
        answer: 'Vendors are liable for any damages caused. You must report any issues with photo/video evidence within 24 hours of the event for us to take action.'
    },
    {
        value: 'item-5',
        question: 'How are payments handled?',
        answer: 'We use Razorpay for secure payments. A partial payment is held in escrow and released to the vendor after the service is completed to your satisfaction.'
    }
];

export const CATEGORIES: Service[] = [
    {
        id: 'venue-decor',
        title: 'Venue & Decor',
        description: 'Tents, stages, floral decor, lighting, and seating arrangements.',
        imageId: 'service-venue'
    },
    {
        id: 'entertainment',
        title: 'Entertainment',
        description: 'DJs, live bands, anchors, dhol performers, and magicians.',
        imageId: 'service-entertainment'
    },
    {
        id: 'catering',
        title: 'Catering & Food',
        description: 'Veg/Non-Veg packages, live counters, dessert stalls, and bartending.',
        imageId: 'service-catering'
    },
    {
        id: 'media',
        title: 'Media & Coverage',
        description: 'Photography, videography, drone shots, and photo booths.',
        imageId: 'service-photography'
    },
    {
        id: 'beauty-styling',
        title: 'Beauty & Styling',
        description: 'Bridal makeup, mehendi artists, hair stylists, and saree drapers.',
        imageId: 'service-beauty'
    },
    {
        id: 'logistics',
        title: 'Logistics & Rentals',
        description: 'Car rentals, power backup, furniture, and portable toilets.',
        imageId: 'service-logistics'
    },
    {
        id: 'gifting',
        title: 'Gifting & Customization',
        description: 'Return gifts, invitation cards, and custom welcome boards.',
        imageId: 'service-gifting'
    },
    {
        id: 'support',
        title: 'Event Support',
        description: 'Bouncers, event managers, clean-up crews, and fire safety.',
        imageId: 'service-support'
    },
    {
        id: 'corporate',
        title: 'Corporate & College',
        description: 'AV equipment, LED walls, corporate catering, and fest setups.',
        imageId: 'service-corporate'
    }
];
