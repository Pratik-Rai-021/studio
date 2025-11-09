
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { DEMO_VENDORS } from '@/lib/demo-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarIcon, MessageSquare } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import PageTransition from '@/components/animations/page-transition';

const bookingSchema = z.object({
  date: z.date({ required_error: 'An event date is required.' }),
  guests: z.number().min(1, 'At least 1 guest is required.'),
});

// Demo data for disabled dates
const today = new Date();
const disabledDays = [
  addDays(today, 5),
  addDays(today, 10),
  addDays(today, 12),
  { from: addDays(today, 20), to: addDays(today, 25) }
];


export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const vendorId = params.vendorId as string;
  
  const [vendor, setVendor] = useState<(typeof DEMO_VENDORS)[0] | null>(null);
  const [image, setImage] = useState<(typeof PlaceHolderImages)[0] | null>(null);

  useEffect(() => {
    const foundVendor = DEMO_VENDORS.find(v => v.id === vendorId) || null;
    setVendor(foundVendor);
    if (foundVendor) {
      const foundImage = PlaceHolderImages.find(p => p.id === foundVendor.imageId) || null;
      setImage(foundImage);
    }
  }, [vendorId]);


  const form = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: 100,
    }
  });

  const onSubmit = (data: any) => {
    // In a real app, you'd save this data
    console.log(data);
    router.push(`/vendor/${vendorId}/payment`);
  };
  
  if (!vendor) {
    return <PageTransition><div className="text-center p-10">Loading vendor details...</div></PageTransition>;
  }

  return (
    <PageTransition>
      <div className="container mx-auto max-w-4xl py-12 md:py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <Card className="flex flex-col h-full">
              {image && (
                <div className="relative h-64 w-full">
                  <Image src={image.imageUrl} alt={vendor.name} fill className="object-cover rounded-t-lg" data-ai-hint={image.imageHint}/>
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{vendor.name}</CardTitle>
                <CardDescription>{vendor.category} in {vendor.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p>Starting from <span className="font-bold">₹{vendor.startingPrice.toLocaleString('en-IN')}</span></p>
                <p className="text-sm text-muted-foreground mt-2">Complete the form to get a detailed quote and proceed to payment.</p>
              </CardContent>
              <CardFooter>
                 <Button variant="outline" className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" /> Chat with Vendor
                  </Button>
              </CardFooter>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Book Your Event</CardTitle>
                <CardDescription>Select an available date for your event.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Event Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !form.watch('date') && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {form.watch('date') ? format(form.watch('date'), "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={form.watch('date')}
                          onSelect={(date) => form.setValue('date', date as Date)}
                          initialFocus
                          disabled={[...disabledDays, { before: today }]}
                        />
                      </PopoverContent>
                    </Popover>
                     {form.formState.errors.date && <p className="text-sm text-destructive">{form.formState.errors.date.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests">Number of Guests (approx.)</Label>
                    <Input
                      id="guests"
                      type="number"
                      placeholder="e.g., 150"
                      {...form.register('guests', { valueAsNumber: true })}
                    />
                     {form.formState.errors.guests && <p className="text-sm text-destructive">{form.formState.errors.guests.message}</p>}
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="time">Event Time</Label>
                    <Input
                      id="time"
                      type="time"
                      defaultValue="19:00"
                    />
                  </div>
                  <Button type="submit" className="w-full" style={{ backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                    Proceed to Payment
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
