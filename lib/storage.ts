import {
  UserProfile,
  LearningProgress,
  QuizAttempt,
  ChallengeSubmission,
  BioAIConversation,
  Achievement,
  LearningModule,
  Lesson,
  Quiz,
  CareerChallenge
} from "@/types";
import {
  INITIAL_MODULES,
  INITIAL_LESSONS,
  INITIAL_QUIZZES,
  INITIAL_ACHIEVEMENTS,
  INITIAL_CHALLENGES
} from "./seed-data";

const STORAGE_KEYS = {
  USER: "biosphere_current_user",
  PROGRESS: "biosphere_learning_progress",
  QUIZ_ATTEMPTS: "biosphere_quiz_attempts",
  SUBMISSIONS: "biosphere_challenge_submissions",
  AI_CONVERSATIONS: "biosphere_ai_conversations",
  CUSTOM_LESSONS: "biosphere_custom_lessons",
  USER_ACHIEVEMENTS: "biosphere_user_achievements",
  THEME: "biosphere_theme_preference",
};

export const DEFAULT_USER: UserProfile = {
  id: "user-demo-1",
  fullName: "Dr. Alex Rivera",
  email: "alex.rivera@biosphere.edu",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  role: "student",
  educationalBackground: "Biotechnology",
  careerInterest: "Healthcare Product Management",
  xp: 1450,
  streakDays: 4,
  longestStreak: 9,
  learningHours: 12.5,
  completedLessonsCount: 3,
  createdAt: new Date().toISOString(),
};

// INITIAL SEED PROGRESS FOR A REALISTIC EXPERIENCE
const INITIAL_PROGRESS: LearningProgress[] = [
  {
    userId: "user-demo-1",
    lessonId: "les-micro-1",
    moduleId: "mod-1",
    status: "completed",
    completionPercentage: 100,
    lastAccessedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    completedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    userId: "user-demo-1",
    lessonId: "les-micro-2",
    moduleId: "mod-1",
    status: "completed",
    completionPercentage: 100,
    lastAccessedAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    userId: "user-demo-1",
    lessonId: "les-diag-1",
    moduleId: "mod-4",
    status: "in_progress",
    completionPercentage: 65,
    lastAccessedAt: new Date().toISOString(),
  },
];

export class LocalStorageManager {
  private static isClient(): boolean {
    return typeof window !== "undefined";
  }

  // --- USER AUTH & PROFILE ---
  static getUser(): UserProfile {
    if (!this.isClient()) return DEFAULT_USER;
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(DEFAULT_USER));
      return DEFAULT_USER;
    }
    try {
      return JSON.parse(data);
    } catch {
      return DEFAULT_USER;
    }
  }

  static saveUser(user: UserProfile): void {
    if (!this.isClient()) return;
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }

  static updateUser(updates: Partial<UserProfile>): UserProfile {
    const current = this.getUser();
    const updated = { ...current, ...updates };
    this.saveUser(updated);
    return updated;
  }

  static awardXP(amount: number): UserProfile {
    const current = this.getUser();
    const updated = { ...current, xp: current.xp + amount };
    this.saveUser(updated);
    return updated;
  }

  // --- LEARNING PROGRESS ---
  static getProgress(userId?: string): LearningProgress[] {
    if (!this.isClient()) return INITIAL_PROGRESS;
    const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(INITIAL_PROGRESS));
      return INITIAL_PROGRESS;
    }
    try {
      const all: LearningProgress[] = JSON.parse(data);
      if (userId) return all.filter((p) => p.userId === userId);
      return all;
    } catch {
      return INITIAL_PROGRESS;
    }
  }

  static saveLessonProgress(
    lessonId: string,
    moduleId: string,
    percentage: number,
    completed: boolean = false
  ): LearningProgress {
    const user = this.getUser();
    const all = this.getProgress();
    const existingIndex = all.findIndex((p) => p.userId === user.id && p.lessonId === lessonId);

    const now = new Date().toISOString();
    let updatedProgress: LearningProgress;

    if (existingIndex >= 0) {
      const current = all[existingIndex];
      const isNewlyCompleted = !current.completedAt && completed;
      updatedProgress = {
        ...current,
        completionPercentage: Math.max(current.completionPercentage, percentage),
        status: completed ? "completed" : percentage > 0 ? "in_progress" : "not_started",
        lastAccessedAt: now,
        completedAt: completed ? (current.completedAt || now) : current.completedAt,
      };
      all[existingIndex] = updatedProgress;

      if (isNewlyCompleted) {
        this.updateUser({
          completedLessonsCount: user.completedLessonsCount + 1,
          xp: user.xp + 100,
        });
      }
    } else {
      updatedProgress = {
        userId: user.id,
        lessonId,
        moduleId,
        status: completed ? "completed" : percentage > 0 ? "in_progress" : "not_started",
        completionPercentage: percentage,
        lastAccessedAt: now,
        completedAt: completed ? now : undefined,
      };
      all.push(updatedProgress);

      if (completed) {
        this.updateUser({
          completedLessonsCount: user.completedLessonsCount + 1,
          xp: user.xp + 100,
        });
      }
    }

    if (this.isClient()) {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(all));
    }
    return updatedProgress;
  }

  // --- QUIZZES ---
  static getQuizAttempts(userId?: string): QuizAttempt[] {
    if (!this.isClient()) return [];
    const data = localStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS);
    if (!data) return [];
    try {
      const all: QuizAttempt[] = JSON.parse(data);
      if (userId) return all.filter((a) => a.userId === userId);
      return all;
    } catch {
      return [];
    }
  }

  static saveQuizAttempt(attempt: Omit<QuizAttempt, "id" | "completedAt">): QuizAttempt {
    const all = this.getQuizAttempts();
    const fullAttempt: QuizAttempt = {
      ...attempt,
      id: `attempt-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    all.push(fullAttempt);

    if (this.isClient()) {
      localStorage.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, JSON.stringify(all));
    }

    if (fullAttempt.passed) {
      this.awardXP(150);
    }
    return fullAttempt;
  }

  // --- CAREER CHALLENGE SUBMISSIONS ---
  static getSubmissions(userId?: string): ChallengeSubmission[] {
    if (!this.isClient()) return [];
    const data = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
    if (!data) return [];
    try {
      const all: ChallengeSubmission[] = JSON.parse(data);
      if (userId) return all.filter((s) => s.userId === userId);
      return all;
    } catch {
      return [];
    }
  }

  static saveSubmission(
    challengeId: string,
    challengeSlug: string,
    answers: Record<string, string>,
    score: number,
    feedback: ChallengeSubmission["feedback"]
  ): ChallengeSubmission {
    const user = this.getUser();
    const all = this.getSubmissions();
    const submission: ChallengeSubmission = {
      id: `sub-${Date.now()}`,
      userId: user.id,
      challengeId,
      challengeSlug,
      answers,
      score,
      feedback,
      submittedAt: new Date().toISOString(),
    };

    all.push(submission);
    if (this.isClient()) {
      localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(all));
    }

    this.awardXP(score >= 80 ? 500 : 350);
    return submission;
  }

  // --- AI CONVERSATIONS ---
  static getAIConversations(): BioAIConversation[] {
    if (!this.isClient()) return [];
    const data = localStorage.getItem(STORAGE_KEYS.AI_CONVERSATIONS);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  static saveAIConversation(conv: BioAIConversation): void {
    const all = this.getAIConversations();
    const index = all.findIndex((c) => c.id === conv.id);
    if (index >= 0) {
      all[index] = conv;
    } else {
      all.unshift(conv);
    }
    if (this.isClient()) {
      localStorage.setItem(STORAGE_KEYS.AI_CONVERSATIONS, JSON.stringify(all));
    }
  }

  // --- CONTENT RETRIEVAL HELPERS ---
  static getModules(): LearningModule[] {
    return INITIAL_MODULES;
  }

  static getModuleBySlug(slug: string): LearningModule | undefined {
    return INITIAL_MODULES.find((m) => m.slug === slug);
  }

  static getLessons(moduleSlug?: string): Lesson[] {
    if (!moduleSlug) return INITIAL_LESSONS;
    return INITIAL_LESSONS.filter((l) => l.moduleSlug === moduleSlug);
  }

  static getLessonBySlug(slug: string): Lesson | undefined {
    return INITIAL_LESSONS.find((l) => l.slug === slug);
  }

  static getQuiz(quizId: string): Quiz | undefined {
    return INITIAL_QUIZZES.find((q) => q.id === quizId);
  }

  static getQuizByLessonId(lessonId: string): Quiz | undefined {
    return INITIAL_QUIZZES.find((q) => q.lessonId === lessonId);
  }

  static getAchievements(): Achievement[] {
    return INITIAL_ACHIEVEMENTS;
  }

  static getChallenges(): CareerChallenge[] {
    return INITIAL_CHALLENGES;
  }

  static getChallengeBySlug(slug: string): CareerChallenge | undefined {
    return INITIAL_CHALLENGES.find((c) => c.slug === slug);
  }
}
