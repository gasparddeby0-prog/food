import type { ActivityLevel, Goal, MacroTargets, Sex } from '@/types';

/**
 * Nutrition math: Basal Metabolic Rate (Mifflin-St Jeor), Total Daily Energy
 * Expenditure (TDEE) and macro distribution. All functions are pure and unit
 * tested (see nutrition.test.ts).
 */

export interface BmrInput {
  sex: Sex;
  weightKg: number;
  heightCm: number;
  age: number;
}

/** Physical Activity Level multipliers applied to BMR to obtain TDEE. */
export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentaire: 1.2,
  leger: 1.375,
  modere: 1.55,
  actif: 1.725,
  tres_actif: 1.9,
};

/** Calorie adjustment factor applied to TDEE depending on the user goal. */
export const GOAL_CALORIE_FACTORS: Record<Goal, number> = {
  perte_poids: 0.8, // -20 % deficit
  maintien: 1.0,
  prise_masse: 1.1, // +10 % surplus
};

/** Target protein in grams per kg of bodyweight, per goal. */
export const PROTEIN_G_PER_KG: Record<Goal, number> = {
  perte_poids: 2.0,
  maintien: 1.6,
  prise_masse: 1.8,
};

/** Share of total calories coming from fat, per goal. */
export const FAT_CALORIE_SHARE: Record<Goal, number> = {
  perte_poids: 0.25,
  maintien: 0.3,
  prise_masse: 0.25,
};

const CALORIES_PER_G = { protein: 4, carbs: 4, fat: 9 } as const;

/**
 * Compute age in whole years from an ISO birth date (YYYY-MM-DD).
 * @param birthDate ISO date string.
 * @param now reference date (defaults to current date) — injectable for tests.
 */
export function computeAge(birthDate: string, now: Date = new Date()): number {
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) {
    throw new Error(`Date de naissance invalide: ${birthDate}`);
  }
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

/**
 * Mifflin-St Jeor Basal Metabolic Rate (kcal/day).
 *
 *   men:   10*kg + 6.25*cm - 5*age + 5
 *   women: 10*kg + 6.25*cm - 5*age - 161
 *
 * For 'autre', the average of the male and female constants (-78) is used.
 */
export function computeBmr({ sex, weightKg, heightCm, age }: BmrInput): number {
  if (weightKg <= 0 || heightCm <= 0 || age <= 0) {
    throw new Error('weightKg, heightCm et age doivent être strictement positifs.');
  }
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const sexConstant = sex === 'homme' ? 5 : sex === 'femme' ? -161 : -78;
  return Math.round(base + sexConstant);
}

/** Total Daily Energy Expenditure = BMR * activity multiplier. */
export function computeTdee(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

/** Apply the goal-based calorie adjustment to a maintenance TDEE. */
export function applyGoalToCalories(tdee: number, goal: Goal): number {
  return Math.round(tdee * GOAL_CALORIE_FACTORS[goal]);
}

/**
 * Split a daily calorie target into protein / carbs / fat grams.
 *
 * Protein is anchored to bodyweight, fat to a calorie share, and carbohydrates
 * fill the remainder. Carbs are clamped at 0 to avoid negative values for very
 * low calorie targets.
 */
export function computeMacros(
  calories: number,
  goal: Goal,
  weightKg: number,
): MacroTargets {
  const protein_g = Math.round(PROTEIN_G_PER_KG[goal] * weightKg);
  const fat_g = Math.round((calories * FAT_CALORIE_SHARE[goal]) / CALORIES_PER_G.fat);

  const proteinCalories = protein_g * CALORIES_PER_G.protein;
  const fatCalories = fat_g * CALORIES_PER_G.fat;
  const remainingCalories = calories - proteinCalories - fatCalories;
  const carbs_g = Math.max(0, Math.round(remainingCalories / CALORIES_PER_G.carbs));

  return { calories, protein_g, carbs_g, fat_g };
}

export interface TargetsInput {
  sex: Sex;
  weightKg: number;
  heightCm: number;
  age: number;
  activityLevel: ActivityLevel;
  goal: Goal;
}

/**
 * End-to-end helper used by onboarding: from profile inputs to the full set of
 * daily targets (calories + macros).
 */
export function computeDailyTargets(input: TargetsInput): MacroTargets {
  const bmr = computeBmr(input);
  const tdee = computeTdee(bmr, input.activityLevel);
  const calories = applyGoalToCalories(tdee, input.goal);
  return computeMacros(calories, input.goal, input.weightKg);
}
