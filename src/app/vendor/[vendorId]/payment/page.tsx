'use client';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CreditCard, Landmark, Wallet, IndianRupee } from 'lucide-react';
import PageTransition from '@/components/animations/page-transition';

const paymentOptions = [
  { id: 'upi', label: 'UPI / QR Code', icon: Wallet },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', icon: Landmark },
];

export default function PaymentPage() {
  const router = useRouter();
  const params = useParams();
  const bookingId = Math.random().toString(36).substring(2, 10).toUpperCase();

  const handlePayment = () => {
    // In a real app, this would integrate with Razorpay
    router.push(`/booking/confirmation/${bookingId}`);
  };

  return (
    <PageTransition>
      <div className="container mx-auto max-w-2xl py-16 px-4">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">Complete Your Payment</CardTitle>
            <CardDescription>Select a secure payment method</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex justify-between items-center bg-secondary p-4 rounded-lg">
                <span className="font-medium">Total Amount</span>
                <span className="text-2xl font-bold">₹15,000</span>
            </div>

            <RadioGroup defaultValue="card" className="space-y-4">
              {paymentOptions.map((option) => (
                <Label
                  key={option.id}
                  htmlFor={option.id}
                  className="flex items-center gap-4 border p-4 rounded-md cursor-pointer hover:bg-secondary has-[input:checked]:bg-secondary has-[input:checked]:border-primary transition-colors"
                >
                  <option.icon className="h-6 w-6 text-primary" />
                  <span className="flex-grow font-medium">{option.label}</span>
                  <RadioGroupItem value={option.id} id={option.id} />
                </Label>
              ))}
            </RadioGroup>

            <Button onClick={handlePayment} className="w-full text-lg h-12" style={{ backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
              <IndianRupee className="mr-2 h-5 w-5" /> Pay Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
