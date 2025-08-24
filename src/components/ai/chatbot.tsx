'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getChatbotResponse } from '@/app/actions';
import type { Message } from 'genkit/history';


export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: [{text: "Hello! I'm your EduConnect AI Assistant, Eddy. How can I help you today?"}],
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isOpen && scrollAreaRef.current) {
        setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }, 100);
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: [{text: input}] };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const result = await getChatbotResponse(newMessages);
    setIsLoading(false);

    if (result.success && result.data) {
      const botMessage: Message = { role: 'model', content: [{text: result.data }]};
      setMessages((prev) => [...prev, botMessage]);
    } else {
      const errorMessage: Message = {
        role: 'model',
        content: [{text: 'Sorry, something went wrong. Please try again.'}],
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };
  
  const getMessageText = (message: Message): string => {
    if (message.content.length > 0 && message.content[0].text) {
      return message.content[0].text;
    }
    return '';
  }

  if (!isClient) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="icon"
          className="rounded-full w-14 h-14 bg-indigo-600 hover:bg-indigo-700 shadow-lg"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>

      <div
        className={cn(
          'fixed bottom-24 right-6 z-50 w-full max-w-lg h-[70vh] flex flex-col bg-card rounded-2xl shadow-2xl transition-transform duration-300 ease-in-out',
          isOpen ? 'transform-none opacity-100' : 'transform translate-y-10 opacity-0 pointer-events-none'
        )}
      >
        <header className="bg-indigo-600 text-white p-4 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-lg font-bold">EduConnect Assistant</h2>
          <div className="flex items-center space-x-2">
            <div className="h-2.5 w-2.5 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Online</span>
          </div>
        </header>

        <ScrollArea className="flex-1" ref={scrollAreaRef}>
           <div className="p-6 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn('flex items-start gap-3 max-w-[85%]', {
                    'ml-auto flex-row-reverse': message.role === 'user',
                  })}
                >
                    <div className={cn('p-2 rounded-full', message.role === 'user' ? 'bg-primary' : 'bg-muted')}>
                        {message.role === 'user' ? <User className="w-5 h-5 text-primary-foreground" /> : <Bot className="w-5 h-5 text-muted-foreground" />}
                    </div>
                  <div
                    className={cn('p-3 rounded-xl shadow-sm break-words', {
                      'bg-primary text-primary-foreground rounded-br-none': message.role === 'user',
                      'bg-muted text-muted-foreground rounded-bl-none': message.role === 'model',
                    })}
                  >
                    <p>{getMessageText(message)}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3 max-w-[85%]">
                    <div className='p-2 rounded-full bg-muted'>
                        <Bot className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="p-3 rounded-xl shadow-sm bg-muted text-muted-foreground rounded-bl-none">
                        <div className="flex items-center space-x-1">
                            <span className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce"></span>
                        </div>
                    </div>
                 </div>
              )}
           </div>
        </ScrollArea>
        
        <div className="p-4 border-t">
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1"
                    disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                </Button>
            </form>
        </div>
      </div>
    </>
  );
}
