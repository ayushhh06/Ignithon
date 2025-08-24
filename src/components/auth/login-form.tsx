'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface LoginFormProps {
  prefilledName?: string;
}

export default function LoginForm({ prefilledName }: LoginFormProps) {
  const [name, setName] = useState(prefilledName || '');
  const [grade, setGrade] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (prefilledName) {
      setName(prefilledName);
    }
  }, [prefilledName]);

  const handleStartLearning = () => {
    if (!name.trim() || !grade) {
      toast({
        title: 'Error',
        description: 'Please enter a name and select a grade.',
        variant: 'destructive',
      });
      return;
    }
    localStorage.setItem('educonnect_isLoggedIn', 'true');
    localStorage.setItem('educonnect_userName', name.trim());
    localStorage.setItem('educonnect_userGrade', grade);
    router.push('/roadmap');
  };

  return (
    <div className="space-y-6">
      {!prefilledName && (
        <Input
          type="text"
          id="name-input"
          placeholder="Enter Student's Name"
          className="w-full p-3 text-lg h-auto bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Student's Name"
        />
      )}
      <Select onValueChange={setGrade} value={grade}>
        <SelectTrigger className="w-full p-3 text-lg h-auto bg-slate-700 border-slate-600 text-white data-[placeholder]:text-slate-400">
          <SelectValue placeholder="Select a Grade" />
        </SelectTrigger>
        <SelectContent>
          {[...Array(8)].map((_, i) => (
            <SelectItem key={i + 1} value={`${i + 1}`}>
              Grade {i + 1}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        id="start-learning-button"
        onClick={handleStartLearning}
        className="w-full font-bold py-3 text-lg h-auto transition duration-300 shadow-lg"
      >
        Start Learning
      </Button>
    </div>
  );
}
