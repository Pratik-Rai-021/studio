'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          size="icon"
          className="rounded-full w-14 h-14"
          style={{ backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <MessageCircle />}
          <span className="sr-only">Toggle Chat</span>
        </Button>
      </div>

      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50">
          <Card className="w-80">
            <CardHeader>
              <CardTitle className="font-headline">EventDeck AI Assistant</CardTitle>
            </CardHeader>
            <CardContent className="h-64 overflow-y-auto">
              <p className="text-sm text-muted-foreground">
                Welcome! How can I help you plan your perfect event today?
              </p>
            </CardContent>
            <CardFooter>
              <div className="flex w-full space-x-2">
                <Input placeholder="Ask about vendors, etc." />
                <Button>Send</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}
