export interface Quiz {
  question: string;
  options: string[];
  answer: string;
}

export interface RoadmapStepData {
  topic: string;
  subject: string;
  color: string;
  bg: string;
  lectures: string[];
  quiz: Quiz;
}

export interface RoadmapData {
  [grade: string]: RoadmapStepData[];
}

export interface Resource {
  title: string;
  subject: 'math' | 'science' | 'social_studies' | 'english' | 'hindi' | 'evs';
  grade: string;
  board: 'cbse' | 'icse';
  type: 'video' | 'article' | 'exercise';
  link: string;
}
