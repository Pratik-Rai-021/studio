import type { Icon } from 'lucide-react';
import { Music, Tent, UtensilsCrossed, Camera, Flower2, Mic } from 'lucide-react';

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: Icon;
  imageId: string;
};

export const SERVICES: Service[] = [
  {
    id: 'dj',
    title: 'DJ Services',
    description: 'Top-rated DJs to keep your party alive all night long.',
    icon: Music,
    imageId: 'service-dj',
  },
  {
    id: 'tent',
    title: 'Tent & Decor',
    description: 'Beautiful and sturdy tents for any outdoor occasion.',
    icon: Tent,
    imageId: 'service-tent',
  },
  {
    id: 'catering',
    title: 'Catering',
    description: 'Delicious multi-cuisine options to delight your guests.',
    icon: UtensilsCrossed,
    imageId: 'service-catering',
  },
    {
    id: 'photography',
    title: 'Photography',
    description: 'Capture your precious moments with our professional photographers.',
    icon: Camera,
    imageId: 'service-photography',
  },
  {
    id: 'decoration',
    title: 'Decoration',
    description: 'Stunning and creative decorations to transform your venue.',
    icon: Flower2,
    imageId: 'service-decoration',
  },
  {
    id: 'mc',
    title: 'Master of Ceremony',
    description: 'Engaging and professional MCs to host your event smoothly.',
    icon: Mic,
    imageId: 'service-mc',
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
      "BookWise made finding the perfect caterer for my client's wedding a breeze. The platform is intuitive and the vendor quality is exceptional. Highly recommended!",
    imageId: 'testimonial-1',
  },
  {
    name: 'Mike R.',
    title: 'Corporate Event Manager',
    quote:
      'I use BookWise for all our company events. The AI concierge is a game-changer for finding vendors that fit our specific needs and budget. It saves me hours of work.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Emily C.',
    title: 'Birthday Party Host',
    quote:
      "Planning my son's birthday was so much easier with BookWise. I found an amazing DJ and a bouncy castle vendor in minutes. The booking process was seamless.",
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
