'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useLocalStorage from '@/hooks/use-local-storage';
import { masterRoadmapData } from '@/lib/data';
import type { RoadmapStepData } from '@/lib/data';
import Image from 'next/image';
import { Check, Lock, Trophy, Flag, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import LectureModal from './lecture-modal';
import QuizModal from './quiz-modal';
import RecommendationTool from '../ai/recommendation-tool';

export default function RoadmapClient() {
  const router = useRouter();
  const [userName, setUserName] = useLocalStorage('educonnect_userName', '');
  const [userGrade, setUserGrade] = useLocalStorage('educonnect_userGrade', '');
  const [progress, setProgress] = useLocalStorage(`educonnect_progress_${userGrade}`, [] as boolean[]);

  const [isClient, setIsClient] = useState(false);
  const [selectedStep, setSelectedStep] = useState<RoadmapStepData | null>(null);
  const [selectedStepIndex, setSelectedStepIndex] = useState(-1);
  const [isLectureModalOpen, setLectureModalOpen] = useState(false);
  const [isQuizModalOpen, setQuizModalOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const isLoggedIn = localStorage.getItem('educonnect_isLoggedIn') === 'true';
    if (!isLoggedIn) {
      router.replace('/');
    }
  }, [router]);

  useEffect(() => {
    if (userGrade) {
      const roadmapData = masterRoadmapData[userGrade] || [];
      const currentProgress = JSON.parse(localStorage.getItem(`educonnect_progress_${userGrade}`) || '[]');
      if (currentProgress.length !== roadmapData.length) {
        setProgress(new Array(roadmapData.length).fill(false));
      }
    }
  }, [userGrade, setProgress]);

  const roadmapData = masterRoadmapData[userGrade] || [];

  const handleStepClick = (stepData: RoadmapStepData, index: number) => {
    const isCompleted = progress[index];
    const isLocked = !isCompleted && index > 0 && !progress[index - 1];
    if (!isLocked && !isCompleted) {
      setSelectedStep(stepData);
      setSelectedStepIndex(index);
      setLectureModalOpen(true);
    }
  };

  const handleLecturesCompleted = () => {
    setLectureModalOpen(false);
    setQuizModalOpen(true);
  };
  
  const handleQuizCompleted = () => {
    if (selectedStepIndex !== -1) {
      const newProgress = [...progress];
      newProgress[selectedStepIndex] = true;
      setProgress(newProgress);
    }
    setQuizModalOpen(false);
    setSelectedStep(null);
    setSelectedStepIndex(-1);
  };


  if (!isClient || !userName || !userGrade) {
    return (
        <div className="text-center">
            <p>Loading Learning Path...</p>
        </div>
    );
  }

  const profileInitial = userName.charAt(0).toUpperCase() || 'S';

  return (
    <>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">
          {userName}'s Learning Path
        </h1>
        <p className="text-lg text-muted-foreground mt-3">
          Your interactive roadmap for Grade {userGrade} success!
        </p>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        <aside className="md:w-1/3 lg:w-1/4 flex flex-col items-center md:items-start gap-6 bg-card p-6 rounded-2xl shadow-sm self-start sticky top-24">
          <div className="flex flex-row md:flex-col items-center gap-4 w-full">
            <Image
              src={`https://placehold.co/100x100/E0F2FE/0EA5E9?text=${profileInitial}`}
              data-ai-hint="profile avatar"
              alt="Student's Profile"
              width={100}
              height={100}
              className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
            />
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-foreground">{userName}</h2>
              <p className="text-muted-foreground">Grade {userGrade}</p>
              <div className="mt-4 flex items-center justify-center md:justify-start gap-2 bg-blue-50 text-blue-700 font-semibold px-3 py-2 rounded-lg dark:bg-blue-900/50 dark:text-blue-300">
                <Clock className="w-5 h-5" />
                <span>20 Min Session</span>
              </div>
            </div>
          </div>
          <div className="w-full pt-4 mt-4 border-t">
             <RecommendationTool studentName={userName} gradeLevel={parseInt(userGrade, 10)} />
          </div>
        </aside>

        <div className="flex-1">
          <div className="roadmap-path">
            <div className="flex justify-center mb-4">
              <div className="bg-card p-3 rounded-full shadow-md">
                <Flag className="w-8 h-8 text-green-500" />
              </div>
            </div>

            {roadmapData.map((item, index) => {
              const isCompleted = progress[index];
              const isLocked = !isCompleted && index > 0 && !progress[index - 1];
              const alignmentClass = index % 2 === 0 ? 'justify-start' : 'justify-end';
              const cardAlignment = index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto';

              return (
                <div key={index} className={cn('flex relative min-h-[120px]', alignmentClass)}>
                  <div className={cn("w-full md:w-1/2 p-2", cardAlignment)}>
                     <div
                        className={cn(
                          'p-4 rounded-xl shadow-md transition-all duration-300 cursor-pointer',
                          item.bg,
                           'hover:-translate-y-1 hover:shadow-xl',
                          isLocked && 'bg-gray-100 opacity-70 pointer-events-none'
                        )}
                        onClick={() => handleStepClick(item, index)}
                      >
                        <span className={`text-xs font-bold uppercase ${item.color}`}>{item.subject}</span>
                        <h3 className="text-lg font-bold text-slate-800 mt-1">{item.topic}</h3>
                     </div>
                  </div>
                  <div
                    className={cn(
                      'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-4 border-card flex items-center justify-center transition-all duration-300 z-10',
                       item.color,
                       isCompleted ? 'bg-green-500 shadow-[0_0_0_4px_#22c55e]' : 'bg-transparent shadow-[0_0_0_4px_currentColor]',
                       isLocked ? 'bg-gray-300 text-gray-400 shadow-[0_0_0_4px_#9ca3af] cursor-not-allowed' : 'cursor-pointer hover:scale-110'
                    )}
                    onClick={() => handleStepClick(item, index)}
                  >
                    {isCompleted && <Check className="w-6 h-6 text-white" strokeWidth={3.5} />}
                    {isLocked && <Lock className="w-6 h-6 text-white" />}
                  </div>
                </div>
              );
            })}

            <div className="flex justify-center mt-4">
              <div className="bg-card p-3 rounded-full shadow-md">
                <Trophy className="w-8 h-8 text-amber-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedStep && (
        <LectureModal
          isOpen={isLectureModalOpen}
          onClose={() => setLectureModalOpen(false)}
          stepData={selectedStep}
          onComplete={handleLecturesCompleted}
        />
      )}
      
      {selectedStep && (
        <QuizModal
          isOpen={isQuizModalOpen}
          onClose={() => setQuizModalOpen(false)}
          stepData={selectedStep}
          onComplete={handleQuizCompleted}
        />
      )}
    </>
  );
}
