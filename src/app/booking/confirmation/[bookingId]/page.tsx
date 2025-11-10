'use client';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2, Home, Phone, MessageSquare } from 'lucide-react';
import PageTransition from '@/components/animations/page-transition';

export default function BookingConfirmationPage() {
  const params = useParams();
  const bookingId = params.bookingId as string;

  return (
    <PageTransition>
      <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4">
        <Card className="w-full max-w-lg text-center">
          <CardHeader>
            <div className="mx-auto w-fit bg-green-100 dark:bg-green-900/50 p-3 md:p-4 rounded-full">
              <CheckCircle2 className="h-10 w-10 md:h-12 md:w-12 text-green-600 dark:text-green-400" />
            </div>
            <CardTitle className="font-headline text-2xl md:text-3xl mt-4">Booking Confirmed!</CardTitle>
            <CardDescription className="text-base md:text-lg">Thank you for choosing EventDeck Events.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              Your booking with ID <span className="font-mono text-primary font-semibold">{bookingId}</span> has been successfully placed.
              You can now contact the vendor directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Button variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" /> Chat with Vendor
                </Button>
                <Button>
                  <Phone className="mr-2 h-4 w-4" /> Call Vendor
                </Button>
            </div>
            <p className="text-xs text-muted-foreground">To protect your privacy, calls are made using a masked number.</p>
          </CardContent>
          <CardFooter className="flex-col gap-4">
             <Button asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Go to Homepage
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </PageTransition>
  );
}
