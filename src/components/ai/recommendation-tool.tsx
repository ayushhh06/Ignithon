'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getLearningPathRecommendations } from '@/app/actions';
import type { LearningPathRecommendationOutput } from '@/ai/flows/learning-path-recommendation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { PlusCircle, Trash2, BrainCircuit, Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  grades: z.array(z.object({
    subject: z.string().min(1, 'Subject is required.'),
    grade: z.coerce.number().min(0, 'Grade must be at least 0.').max(100, 'Grade must be at most 100.'),
  })).min(1, 'At least one grade is required.'),
});

type RecommendationFormValues = z.infer<typeof formSchema>;

interface RecommendationToolProps {
  studentName: string;
  gradeLevel: number;
}

export default function RecommendationTool({ studentName, gradeLevel }: RecommendationToolProps) {
  const [recommendations, setRecommendations] = useState<LearningPathRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      grades: [{ subject: 'Math', grade: 85 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'grades',
  });

  async function onSubmit(data: RecommendationFormValues) {
    setIsLoading(true);
    setRecommendations(null);

    const recentGrades = data.grades.reduce((acc, { subject, grade }) => {
      acc[subject] = grade;
      return acc;
    }, {} as Record<string, number>);

    const input = { studentName, gradeLevel, recentGrades };

    const result = await getLearningPathRecommendations(input);

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Could not fetch recommendations.',
        variant: 'destructive',
      });
    }

    setIsLoading(false);
  }

  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-primary" />
          AI Recommendations
        </CardTitle>
        <CardDescription className="text-xs">
          Enter recent grades to get a personalized focus plan.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2">
                  <FormField
                    control={form.control}
                    name={`grades.${index}.subject`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input placeholder="Subject" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`grades.${index}.grade`}
                    render={({ field }) => (
                      <FormItem className="w-20">
                        <FormControl>
                          <Input type="number" placeholder="0-100" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="shrink-0">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
             <FormMessage>{form.formState.errors.grades?.message}</FormMessage>
            <Button type="button" variant="outline" size="sm" onClick={() => append({ subject: '', grade: 0 })} className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Subject
            </Button>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : 'Get Recommendations'}
            </Button>
          </form>
        </Form>
        {recommendations && (
          <div className="mt-6 space-y-4">
            <div>
                <h4 className="font-semibold text-md flex items-center gap-2 mb-2">
                    <Lightbulb className="w-5 h-5 text-amber-500" />
                    Recommended Focus Areas
                </h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-foreground">
                {recommendations.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-md">Reasoning</h4>
              <p className="text-sm text-muted-foreground">{recommendations.reasoning}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
