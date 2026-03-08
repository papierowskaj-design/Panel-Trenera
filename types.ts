export type BodyMetrics = {
  weight: number;
  height: number;
  bodyFat?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  biceps?: number;
  thighs?: number;
};

export type HealthData = {
  injuries: string;
  medications: string;
  dietaryRestrictions: string;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active';
};

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  status: 'active' | 'inactive';
  lastSession: string;
  avatarUrl?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  metrics?: BodyMetrics;
  health?: HealthData;
  notes?: string;
};

export type Session = {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'personal' | 'consultation' | 'group';
  status: 'scheduled' | 'completed' | 'cancelled';
};

export type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes: string;
};

export type WorkoutPlan = {
  id: string;
  name: string;
  description: string;
  goal?: string;
  exercisesCount: number;
  durationMinutes: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  exercises?: Exercise[];
};
