'use client';

import PageTransition from '@/components/animations/page-transition';
import { useEffect, useState } from 'react';

export default function PrivacyPage() {
  const [date, setDate] = useState('');

  useEffect(() => {
    // This code runs only on the client, after hydration
    setDate(new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  const clauses = [
    {
      title: '1. Data Collection',
      content: 'We collect user and vendor data for booking, verification, and analytics. This includes name, contact info, location, and service history.',
    },
    {
      title: '2. Data Usage',
      content: 'Data is used to improve platform experience, match vendors, and process payments. We do not sell user data.',
    },
    {
      title: '3. Third-Party Services',
      content: 'Razorpay, Firebase, and other services may access limited data for functionality. Their policies apply.',
    },
    {
      title: '4. Cookies & Tracking',
      content: 'We use cookies to track usage patterns and improve performance. Users can manage cookie preferences.',
    },
    {
      title: '5. Data Security',
      content: 'We use encryption and secure servers to protect user data. However, no system is 100% secure.',
    },
    {
      title: '6. User Rights',
      content: 'Users may request data deletion or correction by contacting support.',
    },
    {
      title: '7. Policy Updates',
      content: 'We may update these policies. Continued use implies acceptance of changes.',
    },
  ];

  return (
    <PageTransition>
      <div className="bg-background">
        <div className="container mx-auto py-12 md:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-center mb-2">Privacy Policy</h1>
            <p className="text-center text-muted-foreground mb-8 md:mb-12">Last updated: {date || '...'}</p>
            
            <div className="space-y-8">
              {clauses.map((clause) => (
                <div key={clause.title}>
                  <h2 className="text-xl md:text-2xl font-headline font-bold mb-2">{clause.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{clause.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}