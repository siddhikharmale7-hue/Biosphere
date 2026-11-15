export type EducationalBackground =
  | "BSc / MSc Biology"
  | "Microbiology"
  | "Biotechnology"
  | "Pharmacy / PharmD"
  | "MBA Healthcare Management"
  | "MBA Product Management"
  | "Medicine / MBBS"
  | "Bioengineering / Tech";

export type CareerInterest =
  | "Healthcare Product Management"
  | "Biotech & Pharma Discovery"
  | "Clinical Diagnostics & Laboratory"
  | "Clinical Research & Trials"
  | "Digital Health & AI Innovation"
  | "Hospital Operations & Strategy";

export type UserRole = "student" | "admin";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  educationalBackground: EducationalBackground;
  careerInterest: CareerInterest;
  xp: number;
  streakDays: number;
  longestStreak: number;
  learningHours: number;
  completedLessonsCount: number;
  createdAt: string;
}

export type ModuleCategory =
  | "microworld"
  | "human-body"
  | "pharmalab"
  | "diagnostics"
  | "clinical-research"
  | "healthcare-business"
  | "future-healthcare";

export interface LearningModule {
  id: string;
  slug: ModuleCategory;
  title: string;
  tagline: string;
  description: string;
  accentColor: string;
  glowColor: string;
  iconName: string;
  imageUrl: string;
  totalLessons: number;
  estimatedHours: number;
  topics: string[];
  features: string[];
  displayOrder: number;
  published: boolean;
}

export type LessonType = "text" | "interactive_3d" | "simulation" | "case_study" | "quiz";

export interface Lesson {
  id: string;
  moduleId: string;
  moduleSlug: ModuleCategory;
  title: string;
  slug: string;
  summary: string;
  content: string;
  lessonType: LessonType;
  estimatedMinutes: number;
  displayOrder: number;
  videoUrl?: string;
  interactiveConfig?: {
    type: "3d_bacteria" | "3d_virus" | "3d_fungi" | "3d_heart" | "3d_lungs" | "3d_brain" | "drug_timeline" | "pcr_lab" | "trial_simulator" | "business_sim";
    initialPart?: string;
  };
  keyTakeaways: string[];
  scienceNote?: string;
  businessConnection?: string;
  quizId?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  scientificContext?: string;
  businessImplication?: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  description: string;
  passingScore: number;
  xpReward: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  answers: Record<string, number>;
  completedAt: string;
}

export interface LearningProgress {
  userId: string;
  lessonId: string;
  moduleId: string;
  status: "not_started" | "in_progress" | "completed";
  completionPercentage: number;
  lastAccessedAt: string;
  completedAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: "science" | "diagnostics" | "business" | "streak" | "mastery";
  icon: string;
  xpReward: number;
  unlockedAt?: string;
}

export interface CareerChallenge {
  id: string;
  slug: string;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  xpReward: number;
  companyContext: string;
  problemStatement: string;
  marketInfo: {
    tam: string;
    targetSegment: string;
    reimbursement: string;
    competitors: string[];
  };
  userPersonas: {
    name: string;
    role: string;
    painPoint: string;
    goal: string;
  }[];
  constraints: string[];
  tasks: {
    id: string;
    title: string;
    instruction: string;
    placeholder: string;
  }[];
}

export interface ChallengeSubmission {
  id: string;
  userId: string;
  challengeId: string;
  challengeSlug: string;
  answers: Record<string, string>;
  score: number;
  feedback: {
    strengths: string[];
    improvements: string[];
    mentorSummary: string;
    industryInsight: string;
  };
  submittedAt: string;
}

export type AIMode = "science" | "simple" | "business";

export interface BioAIMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  mode?: AIMode;
  timestamp: string;
  citations?: string[];
  suggestedFollowUps?: string[];
}

export interface BioAIConversation {
  id: string;
  userId: string;
  title: string;
  moduleId?: string;
  createdAt: string;
  messages: BioAIMessage[];
}
