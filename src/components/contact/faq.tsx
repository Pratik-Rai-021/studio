import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from '@/lib/constants';

export default function Faq() {
  return (
    <Accordion type="single" collapsible className="w-full">
      {FAQS.map(faq => (
        <AccordionItem key={faq.value} value={faq.value}>
          <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
          <AccordionContent>
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
