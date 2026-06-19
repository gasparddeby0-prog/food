/**
 * Shared domain enums and types. These mirror the CHECK constraints defined in
 * the Postgres schema (see supabase/migrations).
 */

export type Sex = 'homme' | 'femme' | 'autre';

export type ActivityLevel = 'sedentaire' | 'leger' | 'modere' | 'actif' | 'tres_actif';

export type Goal = 'perte_poids' | 'maintien' | 'prise_masse';

export type MealType = 'petit_dejeuner' | 'dejeuner' | 'diner' | 'collation';

export type SourceMethod = 'photo_ia' | 'code_barre' | 'recherche' | 'manuel';

export type FoodSource = 'openfoodfacts' | 'ia_vision' | 'manuel';

export type CoachRole = 'user' | 'assistant';

/** Per-day nutrition target / total breakdown. */
export interface MacroTargets {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
}
