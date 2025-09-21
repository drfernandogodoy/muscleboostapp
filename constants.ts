import type { UserProfile, WeightEntry, ProteinSource, Workout } from './types';

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Alex',
  age: 18,
  gender: 'other',
  height: 165,
  initialWeight: 80,
  goalWeight: 75,
  activityLevel: 'moderate',
};

export const DEFAULT_WEIGHT_ENTRIES: WeightEntry[] = [
    { id: 1, date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 80, bodyFatPercentage: 28 },
    { id: 2, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 79.8, bodyFatPercentage: 27.9 },
    { id: 3, date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 79.5, bodyFatPercentage: 27.7 },
    { id: 4, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 79.2, bodyFatPercentage: 27.5 },
    { id: 5, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 79.0, bodyFatPercentage: 27.4 },
    { id: 6, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 78.8, bodyFatPercentage: 27.2 },
    { id: 7, date: new Date().toISOString().split('T')[0], weight: 78.5, bodyFatPercentage: 27.0 },
];


export const ALL_PROTEIN_SOURCES: ProteinSource[] = [
    // Egg
    { id: 'egg', name: 'Eggs', category: 'egg' },
    // Dairy
    { id: 'milk', name: 'Milk', category: 'dairy' },
    { id: 'cheese', name: 'Cheese', category: 'dairy' },
    { id: 'yogurt', name: 'Yogurt', category: 'dairy' },
    { id: 'cream', name: 'Cream', category: 'dairy' },
    { id: 'icecream', name: 'Ice Cream', category: 'dairy' },
    { id: 'cottage_cheese', name: 'Cottage Cheese', category: 'dairy' },
    // Sea
    { id: 'white_fish', name: 'White Fish', category: 'sea' },
    { id: 'blue_fish', name: 'Blue Fish (Sardines, Mackerel)', category: 'sea' },
    { id: 'seafood', name: 'Seafood Mix (Shrimp, Mussels)', category: 'sea' },
    { id: 'tuna', name: 'Tuna', category: 'sea' },
    { id: 'salmon', name: 'Salmon', category: 'sea' },
    // Meat
    { id: 'chicken', name: 'Chicken Breast', category: 'meat' },
    { id: 'beef', name: 'Beef (Steak, Ground)', category: 'meat' },
    { id: 'pork', name: 'Pork', category: 'meat' },
    { id: 'burger', name: 'Burger Patty', category: 'meat' },
    { id: 'kebap', name: 'Kebap Meat', category: 'meat' },
    { id: 'sausage', name: 'Sausage', category: 'meat' },
    { id: 'turkey', name: 'Turkey', category: 'meat' },
    // Vegetable
    { id: 'beans', name: 'Beans (Black, Kidney)', category: 'vegetable' },
    { id: 'lentils', name: 'Lentils', category: 'vegetable' },
    { id: 'chickpeas', name: 'Chickpeas', category: 'vegetable' },
    { id: 'soy_beans', name: 'Edamame (Soy Beans)', category: 'vegetable' },
    { id: 'soy_drink', name: 'Soy Drink', category: 'vegetable' },
    { id: 'tofu', name: 'Tofu', category: 'vegetable' },
    { id: 'quinoa', name: 'Quinoa', category: 'vegetable' },
];

export const WORKOUT_ROUTINES: Workout[] = [
  {
    id: 'full-body',
    title: 'Full Body Foundation',
    focus: 'Beginner Friendly',
    description: 'A balanced, full-body workout designed to build a solid foundation of strength and muscle. Perform this routine 2-3 times per week on non-consecutive days.',
    exercises: [
      { name: 'Squats', sets: '3', reps: '8-12' },
      { name: 'Push-ups (or Knee Push-ups)', sets: '3', reps: 'As many as possible' },
      { name: 'Dumbbell Rows', sets: '3', reps: '8-12 per arm' },
      { name: 'Overhead Press', sets: '3', reps: '8-12' },
      { name: 'Plank', sets: '3', reps: '30-60 seconds' },
      { name: 'Glute Bridges', sets: '3', reps: '12-15' },
    ],
  },
  {
    id: 'upper-lower',
    title: 'Upper/Lower Body Split',
    focus: 'Intermediate',
    description: 'This classic 4-day split allows for more volume and focus on specific muscle groups, promoting muscle growth. Alternate between upper and lower body days with rest days in between.',
    exercises: [
      { name: 'Day 1: Upper Body', sets: 'Bench Press (3x5-8), Bent-Over Rows (3x5-8), Lateral Raises (3x10-15), Bicep Curls (3x10-15), Tricep Pushdowns (3x10-15)', reps: '' },
      { name: 'Day 2: Lower Body', sets: 'Deadlifts (3x5-8), Leg Press (3x10-15), Leg Curls (3x10-15), Calf Raises (4x10-15), Ab Crunches (3x15-20)', reps: '' },
      { name: 'Day 3: Upper Body', sets: 'Overhead Press (3x5-8), Pull-ups (or Lat Pulldowns) (3x8-12), Dumbbell Flyes (3x10-15), Hammer Curls (3x10-15), Overhead Tricep Extensions (3x10-15)', reps: '' },
      { name: 'Day 4: Lower Body', sets: 'Squats (3x5-8), Lunges (3x10-15 per leg), Romanian Deadlifts (3x10-15), Leg Extensions (3x10-15), Hanging Leg Raises (3x15-20)', reps: '' },
    ],
  },
  {
    id: 'ppl',
    title: 'Push/Pull/Legs (PPL)',
    focus: 'Advanced',
    description: 'A popular and effective split for advanced lifters, focusing on movement patterns. Typically run as a 3 or 6-day cycle (P-P-L-Rest-Repeat or P-P-L-P-P-L-Rest).',
    exercises: [
      { name: 'Day 1: Push (Chest, Shoulders, Triceps)', sets: 'Incline Dumbbell Press (4x8-12), Seated Dumbbell Shoulder Press (4x8-12), Cable Crossover (3x12-15), Skull Crushers (3x10-12)', reps: '' },
      { name: 'Day 2: Pull (Back, Biceps)', sets: 'Barbell Rows (4x8-12), Wide Grip Lat Pulldowns (4x10-12), Face Pulls (3x15-20), Preacher Curls (3x10-12)', reps: '' },
      { name: 'Day 3: Legs (Quads, Hamstrings, Glutes, Calves)', sets: 'Barbell Back Squats (4x8-12), Stiff-Legged Deadlifts (4x10-12), Hack Squat (3x12-15), Seated Calf Raises (5x15-20)', reps: '' },
    ],
  },
];