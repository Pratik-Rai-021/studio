'use client';

import PageTransition from '@/components/animations/page-transition';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const team = [
  {
    name: 'Priya Sharma',
    role: 'Founder & CEO',
    imageId: 'testimonial-1',
  },
  {
    name: 'Amit Kumar',
    role: 'Head of Vendor Relations',
    imageId: 'testimonial-2',
  },
  {
    name: 'Sunita Reddy',
    role: 'Lead Developer',
    imageId: 'testimonial-3',
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="container mx-auto max-w-5xl py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold">About EventDeck Events</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We are passionate about making event planning in Hyderabad simple, transparent, and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                <h2 className="text-2xl font-headline font-bold">Our Mission</h2>
                <p>
                Our mission is to connect people with the best local vendors to create unforgettable events. We believe that planning a wedding, a corporate event, or a simple birthday party should be an exciting experience, not a stressful one. By providing a trusted platform with verified vendors, transparent pricing, and secure communication, we empower our users to bring their vision to life.
                </p>
                <h2 className="text-2xl font-headline font-bold mt-8">Our Story</h2>
                <p>
                Founded in Hyderabad, EventDeck Events was born from a simple idea: what if there was one place to find and book every service needed for an event? From magnificent venues in Jubilee Hills to the best biryani caterers in the Old City, we set out to build a marketplace that celebrates the rich culture and diverse talent of our city. Today, we are proud to be the go-to platform for event planning in the region.
                </p>
            </div>
            <div>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Meet the Team</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {team.map((member) => {
                             const image = PlaceHolderImages.find(p => p.id === member.imageId);
                            return(
                            <div key={member.name} className="flex items-center gap-4">
                               {image && (
                                <Avatar className="w-16 h-16">
                                    <AvatarImage src={image.imageUrl} alt={member.name} />
                                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                               )}
                                <div>
                                    <p className="font-semibold">{member.name}</p>
                                    <p className="text-sm text-muted-foreground">{member.role}</p>
                                </div>
                            </div>
                        )})}
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </PageTransition>
  );
}
