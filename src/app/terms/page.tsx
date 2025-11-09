'use client';

import PageTransition from '@/components/animations/page-transition';
import { useEffect, useState } from 'react';

export default function TermsPage() {
  const [date, setDate] = useState('');

  useEffect(() => {
    // This code runs only on the client, after hydration
    setDate(new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);
  
  const clauses = [
    {
      title: '1. Acceptance of Terms',
      content: 'By using the platform, users and vendors agree to abide by these Terms & Conditions.',
    },
    {
      title: '2. Platform Role Disclaimer',
      content: 'The platform acts as a facilitator between users and vendors. It is not responsible for service execution unless explicitly stated.',
    },
    {
      title: '3. User Eligibility',
      content: 'Users must be 18+ or have guardian consent. Vendors must provide valid ID and business documents.',
    },
    {
      title: '4. Booking Policy',
      content: 'All bookings are subject to vendor availability and confirmation. Platform reserves the right to cancel or modify bookings.',
    },
    {
      title: '5. Cancellation Policy',
      content: 'Users may cancel within 24 hours of booking for a full refund. After 24 hours, cancellations are subject to vendor and admin approval. Cancellations within 48 hours of the event date are non-refundable unless due to verified emergencies.',
    },
    {
      title: '6. Refund Policy',
      content: 'Refunds are processed within 7 working days. Partial refunds may apply based on vendor effort and platform fees.',
    },
    {
      title: '7. Vendor Compliance Clause',
      content: 'Vendors must honor bookings, pricing, and service descriptions. Failure to comply may result in penalties or delisting.',
    },
    {
      title: '8. Damage Liability Clause',
      content: 'Vendors are liable for any damages caused during service delivery. Users must report issues within 24 hours of the event.',
    },
    {
      title: '9. Dispute Resolution Clause',
      content: 'Disputes will be reviewed by the platform admin. Decisions are final. Jurisdiction lies with Hyderabad District Court.',
    },
    {
      title: '10. Payment Terms',
      content: 'Payments are processed via Razorpay. Escrow holds partial payments until service completion. Platform may deduct commission before vendor payout.',
    },
    {
      title: '11. Call Masking & Communication Clause',
      content: 'All communication must occur via platform channels. Direct contact outside the app may result in loss of protection and penalties.',
    },
    {
      title: '12. Bypass Prevention Clause',
      content: 'Vendors and users must not bypass the platform for offline deals. Violations may lead to account suspension and legal action.',
    },
    {
      title: '13. Account Suspension & Termination',
      content: 'Platform reserves the right to suspend or terminate accounts for violations, fraud, or misuse.',
    },
    {
      title: '14. Force Majeure',
      content: 'Platform is not liable for delays or cancellations due to natural disasters, government actions, or other uncontrollable events.',
    },
  ];

  return (
    <PageTransition>
      <div className="bg-background">
        <div className="container mx-auto py-12 md:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-center mb-2">Terms & Conditions</h1>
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