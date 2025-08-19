// User Types
export interface User {
  uid: string;
  email: string;
  role: 'student' | 'teacher' | 'parent';
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
}

export interface Student extends User {
  role: 'student';
  class: number; // 3-10
  subjects: string[];
  parentId?: string;
  teacherIds: string[];
}

export interface Teacher extends User {
  role: 'teacher';
  subjects: string[];
  classes: number[]; // 3-10
  studentIds: string[];
}

export interface Parent extends User {
  role: 'parent';
  childrenIds: string[];
}

// Educational Content Types
export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Chapter {
  id: string;
  subjectId: string;
  name: string;
  description: string;
  topics: Topic[];
}

export interface Topic {
  id: string;
  chapterId: string;
  name: string;
  description: string;
  content: string;
  arVrContent?: string;
  quizIds: string[];
}

// Quiz Types
export interface Quiz {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  chapterId?: string;
  topicId?: string;
  class: number;
  questions: Question[];
  timeLimit?: number; // in minutes
  totalMarks: number;
  createdBy: string; // teacher ID
  createdAt: Date;
  isActive: boolean;
}

export interface Question {
  id: string;
  text: string;
  type: 'mcq' | 'true_false' | 'fill_blank';
  options?: string[];
  correctAnswer: string | string[];
  marks: number;
  explanation?: string;
}

export interface QuizResult {
  id: string;
  quizId: string;
  studentId: string;
  answers: Answer[];
  score: number;
  totalMarks: number;
  timeTaken: number; // in seconds
  completedAt: Date;
}

export interface Answer {
  questionId: string;
  selectedAnswer: string | string[];
  isCorrect: boolean;
  marks: number;
}

// Test & Practice Papers
export interface PracticePaper {
  id: string;
  title: string;
  subjectId: string;
  class: number;
  board: 'CBSE' | 'ICSE' | 'PSEB';
  year: number;
  type: 'practice' | 'previous_year';
  fileUrl: string;
  totalQuestions: number;
  timeLimit: number;
  totalMarks: number;
}

// Games
export interface Game {
  id: string;
  name: string;
  description: string;
  category: 'educational' | 'fun' | 'puzzle' | 'coloring';
  ageGroup: string;
  subjects: string[];
  unityWebGLUrl?: string;
  apiUrl?: string;
  thumbnail: string;
  isActive: boolean;
}

// Progress Tracking
export interface ModuleProgress {
  id: string;
  studentId: string;
  topicId: string;
  completionPercentage: number;
  timeSpent: number; // in seconds
  lastAccessed: Date;
  quizScores: number[];
  weakPoints: string[];
}

export interface ScreenTime {
  id: string;
  studentId: string;
  date: Date;
  totalTime: number; // in seconds
  moduleBreakdown: {
    [moduleId: string]: number;
  };
}

// AI Insights
export interface AIInsight {
  id: string;
  studentId: string;
  subjectId: string;
  topicId?: string;
  type: 'weak_point' | 'improvement_suggestion' | 'risk_alert';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  suggestedResources: string[];
  createdAt: Date;
}

// Reports
export interface Report {
  id: string;
  studentId: string;
  type: 'progress' | 'performance' | 'screen_time';
  period: 'daily' | 'weekly' | 'monthly' | 'custom';
  startDate: Date;
  endDate: Date;
  data: any;
  generatedAt: Date;
  generatedBy: string;
}


