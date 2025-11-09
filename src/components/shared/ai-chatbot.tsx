'use client';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { chat } from '@/ai/flows/chatbot';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  message: z.string().min(1),
});

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function AiChatbot() {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Welcome! How can I help you plan your perfect event today?",
    },
  ]);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });
  
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.message };
    setMessages(prev => [...prev, userMessage]);
    form.reset();

    try {
      const result = await chat({ message: values.message });
      const assistantMessage: Message = { role: 'assistant', content: result.response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'AI Assistant Error',
        description: error.message || 'There was an issue getting a response.',
      });
      setMessages(prev => prev.slice(0, -1)); // Remove the user's message if there was an error
    }
    setIsLoading(false);
  }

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
          <Card className="w-80 md:w-96 flex flex-col h-[60vh]">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Bot /> EventDeck AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent ref={chatContainerRef} className="flex-grow overflow-y-auto space-y-4 pr-2">
              {messages.map((message, index) => (
                <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                  {message.role === 'assistant' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                  <div className={`rounded-lg px-3 py-2 text-sm ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary'
                    }`}>
                    {message.content}
                  </div>
                  {message.role === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0" />}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3">
                   <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                   <div className="rounded-lg px-3 py-2 text-sm bg-secondary flex items-center">
                     <Loader2 className="h-4 w-4 animate-spin" />
                   </div>
                 </div>
              )}
            </CardContent>
            <CardFooter>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full space-x-2">
                <Input placeholder="Ask about vendors..." {...form.register('message')} disabled={isLoading} />
                <Button type="submit" size="icon" disabled={isLoading}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}
