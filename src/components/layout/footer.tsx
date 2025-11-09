'use client';

import Link from 'next/link';
import { Twitter, Facebook, Instagram } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/icons/logo';

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-card border-t mt-16">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <Link href="/" className="flex items-center space-x-2">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold font-headline">EventDeck</span>
            </Link>
            <p className="text-muted-foreground text-base">
              Your one-stop solution for event planning.
            </p>
            <div className="flex space-x-6">
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    <span className="sr-only">Facebook</span>
                    <Facebook className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    <span className="sr-only">Instagram</span>
                    <Instagram className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    <span className="sr-only">Twitter</span>
                    <Twitter className="h-6 w-6" />
                </Link>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Solutions</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link href="/categories" className="text-base text-muted-foreground hover:text-primary">Find Vendors</Link></li>
                  <li><Link href="/ai-concierge" className="text-base text-muted-foreground hover:text-primary">AI Concierge</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Support</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link href="/contact" className="text-base text-muted-foreground hover:text-primary">Contact Us</Link></li>
                  <li><Link href="/contact#faq" className="text-base text-muted-foreground hover:text-primary">FAQ</Link></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link href="/about" className="text-base text-muted-foreground hover:text-primary">About</Link></li>
                  <li><Link href="/vendor/auth/signup" className="text-base text-muted-foreground hover:text-primary">Become a Vendor</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link href="/privacy" className="text-base text-muted-foreground hover:text-primary">Privacy</Link></li>
                  <li><Link href="/terms" className="text-base text-muted-foreground hover:text-primary">Terms</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-base text-muted-foreground xl:text-center">&copy; {year} EventDeck, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
