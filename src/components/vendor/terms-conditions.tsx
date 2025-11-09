'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Calendar, Hammer, PhoneOff, Banknote, Scale } from 'lucide-react';

const terms = [
  {
    title: "Cancellation Policy",
    icon: Calendar,
    content: "Vendors may cancel within 24 hours of booking without penalty. After 24 hours, cancellations require admin approval and may result in penalties. Cancellations within 48 hours of the event date are strongly discouraged and may lead to delisting from the platform.",
  },
  {
    title: "Damage Liability",
    icon: Hammer,
    content: "Vendors are held responsible for any damages caused to property or equipment during service delivery. Users must report any damage with evidence within 24 hours of the event conclusion. The platform reserves the right to deduct compensation from vendor earnings if liability is established.",
  },
  {
    title: "Call Masking & Bypass Prevention",
    icon: PhoneOff,
    content: "To protect all parties, all communication must occur through the platform's official channels. Vendors must not share personal contact details (phone, email, etc.) with users or attempt to take conversations offline. Any breach of this policy may result in immediate suspension, withholding of payouts, or legal action.",
  },
  {
    title: "Payment Terms",
    icon: Banknote,
    content: "All payments are securely processed via Razorpay. An escrow system holds a partial payment until the event is successfully completed. The platform deducts its commission before the final payout is released to the vendor's linked bank account.",
  },
  {
    title: "Jurisdiction & Dispute Resolution",
    icon: Scale,
    content: "All disputes between users and vendors will be arbitrated by the platform's admin team. Their decision will be considered final. All legal matters fall under the jurisdiction of the Hyderabad District Court.",
  },
];


export default function TermsAndConditions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Platform Terms & Conditions</CardTitle>
                <CardDescription>A summary of key policies you must adhere to.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {terms.map((term, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger>
                                <div className="flex items-center gap-3">
                                    <term.icon className="h-5 w-5 text-primary" />
                                    <span>{term.title}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                {term.content}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}
