'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { RoadmapStepData } from '@/lib/data';

interface LectureModalProps {
  isOpen: boolean;
  onClose: () => void;
  stepData: RoadmapStepData;
  onComplete: () => void;
}

export default function LectureModal({
  isOpen,
  onClose,
  stepData,
  onComplete,
}: LectureModalProps) {
  const [checkedLectures, setCheckedLectures] = useState<boolean[]>(
    new Array(stepData.lectures.length).fill(false)
  );

  useEffect(() => {
    // Reset checked state when a new step is opened
    setCheckedLectures(new Array(stepData.lectures.length).fill(false));
  }, [stepData]);

  const handleCheckChange = (index: number) => {
    const newChecked = [...checkedLectures];
    newChecked[index] = !newChecked[index];
    setCheckedLectures(newChecked);
  };

  const allLecturesCompleted = checkedLectures.every(Boolean);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{stepData.topic}</DialogTitle>
          <DialogDescription>
            Complete all lectures to unlock the quiz.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <h3 className="text-lg font-semibold text-foreground mb-4">Lectures</h3>
          <ScrollArea className="h-64 pr-4">
            <div className="space-y-3">
              {stepData.lectures.map((lecture, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-secondary rounded-lg"
                >
                  <Checkbox
                    id={`lecture-${index}`}
                    checked={checkedLectures[index]}
                    onCheckedChange={() => handleCheckChange(index)}
                  />
                  <label
                    htmlFor={`lecture-${index}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {lecture}
                  </label>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
        <DialogFooter className="mt-4 pt-4 border-t">
            <div className="w-full text-center">
                 <h3 className="text-lg font-semibold text-foreground mb-2">Quiz</h3>
                 <p className="text-muted-foreground mb-4 text-sm">Complete all lectures to unlock the final quiz for this section.</p>
                 <Button
                    onClick={onComplete}
                    disabled={!allLecturesCompleted}
                    className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-400 disabled:cursor-not-allowed"
                 >
                     Take Quiz
                 </Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
