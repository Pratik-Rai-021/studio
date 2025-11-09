'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { aiPoweredEventConcierge } from '@/ai/flows/ai-powered-event-concierge';
import PageTransition from '@/components/animations/page-transition';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  requirements: z.string().min(10, { message: 'Please describe your requirements in at least 10 characters.' }),
  preferences: z.string().optional(),
  constraints: z.string().optional(),
});

export default function AiConciergePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      requirements: '',
      preferences: '',
      constraints: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations('');
    try {
      const result = await aiPoweredEventConcierge(values);
      setRecommendations(result.recommendations);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'AI Concierge Error',
        description: error.message || 'There was an issue getting recommendations.',
      });
    }
    setIsLoading(false);
  }

  return (
    <PageTransition>
      <div className="container mx-auto max-w-4xl py-12 md:py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-headline font-bold">AI Event Concierge</h1>
          <p className="mt-2 text-base md:text-lg text-muted-foreground">Let our AI help you find the perfect vendors and packages for your event.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <Card>
            <CardHeader>
              <CardTitle>Tell Us What You Need</CardTitle>
              <CardDescription>The more details you provide, the better the recommendations.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="requirements"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Event Requirements</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., A wedding reception for 150 guests in Jubilee Hills, Hyderabad with Hyderabadi cuisine and a live ghazal band." {...field} rows={4} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="preferences"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferences (Optional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., We prefer traditional floral decor, and a separate stage for the bride and groom." {...field} rows={3} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="constraints"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Constraints (Optional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., Budget is approx ₹5,00,000. The event must be on a weekend in December." {...field} rows={3} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={isLoading} style={{ backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Get Recommendations
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
              <CardDescription>Here's what our AI suggests for your event.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center items-center h-full min-h-64">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : recommendations ? (
                <div className="prose dark:prose-invert max-w-none text-sm whitespace-pre-wrap">{recommendations}</div>
              ) : (
                <div className="flex justify-center items-center h-full min-h-64 text-muted-foreground text-center">
                  <p>Your recommendations will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
