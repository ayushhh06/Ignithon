'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { MessageSquare, Send, Loader2, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getChatbotResponse } from '@/app/actions';
import Logo from '../logo';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

const initialHistory: ChatMessage[] = [
  { role: 'model', content: "Hello! I'm Sparky, your friendly AI assistant for EduConnect. How can I help you learn today?" },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialHistory);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newUserMessage: ChatMessage = { role: 'user', content: input };
    const currentMessages = [...messages, newUserMessage];
    setMessages(currentMessages);
    setInput('');
    setIsLoading(true);
    
    // Pass the history *before* the new user message
    const historyForApi = messages;

    const result = await getChatbotResponse({
        history: historyForApi,
        message: input,
    });

    if (result.success && result.data) {
        const newModelMessage: ChatMessage = { role: 'model', content: result.data };
        setMessages([...currentMessages, newModelMessage]);
    } else {
        const errorMessage: ChatMessage = { role: 'model', content: "Sorry, I couldn't get a response. Please try again."};
        setMessages([...currentMessages, errorMessage]);
    }
    setIsLoading(false);
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50"
          >
            <Sparkles className="h-8 w-8" />
          </Button>
        </SheetTrigger>
        <SheetContent className="flex flex-col p-0" side="right">
          <SheetHeader className="p-4 border-b">
            <SheetTitle className="flex items-center gap-2">
                <Logo className="w-6 h-6 text-primary" />
                <span>EduConnect AI Assistant</span>
            </SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
                {messages.map((message, index) => (
                    <div
                    key={index}
                    className={cn(
                        'flex items-end gap-2',
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                    >
                    {message.role === 'model' && <Logo className="w-6 h-6 text-primary shrink-0"/>}
                    <div
                        className={cn(
                        'max-w-xs rounded-2xl p-3 text-sm',
                        message.role === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-secondary rounded-bl-none'
                        )}
                    >
                        {message.content}
                    </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start items-end gap-2">
                         <Logo className="w-6 h-6 text-primary shrink-0"/>
                        <div className="bg-secondary p-3 rounded-2xl rounded-bl-none">
                            <Loader2 className="h-4 w-4 animate-spin" />
                        </div>
                    </div>
                )}
            </div>
          </ScrollArea>
          <SheetFooter className="p-4 border-t">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex w-full items-center space-x-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about any topic..."
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
