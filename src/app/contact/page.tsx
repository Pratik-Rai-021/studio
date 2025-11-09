'use client';

import PageTransition from '@/components/animations/page-transition';
import Faq from '@/components/contact/faq';
import ContactForm from '@/components/contact/contact-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ContactPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <PageTransition>
      <div className="container mx-auto max-w-6xl py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-headline font-bold">Get in Touch</h1>
          <p className="mt-2 text-base md:text-lg text-muted-foreground">We're here to help with any questions you may have.</p>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Send us a message</CardTitle>
              </CardHeader>
              <CardContent>
                {isMounted ? <ContactForm /> : <div className="h-[450px]" />}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="font-headline">Direct Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <Button asChild className="w-full" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                    <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
                    </a>
                </Button>
                <Button asChild variant="outline" className="w-full">
                    <a href="tel:+1234567890">
                        <Phone className="mr-2 h-4 w-4" /> Call Support
                    </a>
                </Button>
              </CardContent>
            </Card>
            <div id="faq">
                <h2 className="text-2xl font-headline font-bold mb-4">Frequently Asked Questions</h2>
                {isMounted ? <Faq /> : <div className="h-[300px]" />}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
