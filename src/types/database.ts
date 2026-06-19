/**
 * Hand-written types describing the Supabase Postgres schema.
 *
 * These can later be replaced/augmented by the auto-generated types from
 * `supabase gen types typescript`. They are kept in sync with the SQL in
 * supabase/migrations.
 */
import type {
  ActivityLevel,
  CoachRole,
  FoodSource,
  Goal,
  MealType,
  Sex,
  SourceMethod,
} from './index';

export interface Profile {
  id: string;
  full_name: string | null;
  sex: Sex | null;
  birth_date: string | null;
  height_cm: number | null;
  activity_level: ActivityLevel | null;
  goal: Goal | null;
  target_calories: number | null;
  target_protein_g: number | null;
  target_carbs_g: number | null;
  target_fat_g: number | null;
  created_at: string;
}

export interface WeightLog {
  id: string;
  user_id: string;
  weight_kg: number;
  logged_at: string;
  note: string | null;
  created_at: string;
}

export interface Food {
  id: string;
  name: string;
  brand: string | null;
  barcode: string | null;
  calories_100g: number | null;
  protein_100g: number | null;
  carbs_100g: number | null;
  fat_100g: number | null;
  fiber_100g: number | null;
  image_url: string | null;
  source: FoodSource | null;
  created_at: string;
}

export interface DiaryEntry {
  id: string;
  user_id: string;
  food_id: string | null;
  meal_type: MealType | null;
  quantity_g: number;
  entry_date: string;
  source_method: SourceMethod | null;
  photo_url: string | null;
  ai_confidence: number | null;
  created_at: string;
}

export interface CoachConversation {
  id: string;
  user_id: string;
  created_at: string;
}

export interface CoachMessage {
  id: string;
  conversation_id: string;
  role: CoachRole;
  content: string;
  created_at: string;
}

/** Generic helper shape for insert/update payloads. */
type Insertable<T> = Omit<T, 'id' | 'created_at'> & {
  id?: string;
  created_at?: string;
};

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at'> & { created_at?: string };
        Update: Partial<Profile>;
        Relationships: [];
      };
      weight_logs: {
        Row: WeightLog;
        Insert: Insertable<WeightLog>;
        Update: Partial<WeightLog>;
        Relationships: [];
      };
      foods: {
        Row: Food;
        Insert: Insertable<Food>;
        Update: Partial<Food>;
        Relationships: [];
      };
      diary_entries: {
        Row: DiaryEntry;
        Insert: Insertable<DiaryEntry>;
        Update: Partial<DiaryEntry>;
        Relationships: [];
      };
      coach_conversations: {
        Row: CoachConversation;
        Insert: Insertable<CoachConversation>;
        Update: Partial<CoachConversation>;
        Relationships: [];
      };
      coach_messages: {
        Row: CoachMessage;
        Insert: Insertable<CoachMessage>;
        Update: Partial<CoachMessage>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
