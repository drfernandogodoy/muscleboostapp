export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  initialWeight: number; // in kg
  goalWeight: number; // in kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
}

export interface WeightEntry {
  id: number;
  date: string; // ISO string format
  weight: number; // in kg
  bodyFatPercentage?: number;
}

export type ProteinCategory = 'egg' | 'dairy' | 'sea' | 'meat' | 'vegetable';

export interface ProteinSource {
  id: string;
  name: string;
  category: ProteinCategory;
}

export interface DailyProteinPlan {
  day: string; // e.g., 'Monday'
  proteins: string[]; // Just the names of the proteins
}

export type WeeklyProteinPlan = DailyProteinPlan[];

export interface RecipeSuggestion {
  name: string;
  description: string;
  proteinsUsed: string[];
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
}

export interface Workout {
  id: string;
  title: string;
  focus: string;
  description: string;
  exercises: Exercise[];
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  TRACKER = 'TRACKER',
  MEAL_PLANNER = 'MEAL_PLANNER',
  AI_CONSULTANT = 'AI_CONSULTANT',
  PROFILE = 'PROFILE',
  BOOK_CONSULTATION = 'BOOK_CONSULTATION',
  WORKOUTS = 'WORKOUTS'
}