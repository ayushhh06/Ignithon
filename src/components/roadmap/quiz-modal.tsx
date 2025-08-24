'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { RoadmapStepData } from '@/lib/data';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  stepData: RoadmapStepData;
  onComplete: () => void;
}

export default function QuizModal({
  isOpen,
  onClose,
  stepData,
  onComplete,
}: QuizModalProps) {
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const { toast } = useToast();
  const { quiz } = stepData;

  const handleSubmit = () => {
    if (!selectedValue) {
      toast({
        title: 'No Answer Selected',
        description: 'Please select an answer to continue.',
        variant: 'destructive',
      });
      return;
    }

    if (selectedValue === quiz.answer) {
      toast({
        title: 'Correct!',
        description: `Great job! You've completed the ${stepData.topic} module.`,
        variant: 'default',
        className: 'bg-green-500 text-white',
      });
      onComplete();
    } else {
      toast({
        title: 'Not Quite',
        description: 'That\'s not the right answer. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{stepData.topic} - Quiz</DialogTitle>
          <DialogDescription>
            Answer the question to complete the module.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="font-semibold mb-4">{quiz.question}</p>
          <RadioGroup onValueChange={setSelectedValue}>
            <div className="space-y-2">
              {quiz.options.map((option, index) => (
                <Label
                  key={index}
                  htmlFor={`option-${index}`}
                  className="flex items-center p-3 bg-secondary rounded-lg cursor-pointer hover:bg-secondary/80"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} className="mr-3" />
                  {option}
                </Label>
              ))}
            </div>
          </RadioGroup>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
