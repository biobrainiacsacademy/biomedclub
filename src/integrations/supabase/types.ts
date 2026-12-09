export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      feedback_responses: {
        Row: {
          additional_feedback: string | null
          attending_interest: string
          cant_attend_reason: string | null
          cant_attend_reason_other: string | null
          created_at: string
          id: string
          reschedule_preference: string | null
          topics_interest: string | null
        }
        ComputedFields: never
        Insert: {
          additional_feedback?: string | null
          attending_interest: string
          cant_attend_reason?: string | null
          cant_attend_reason_other?: string | null
          created_at?: string
          id?: string
          reschedule_preference?: string | null
          topics_interest?: string | null
        }
        Update: {
          additional_feedback?: string | null
          attending_interest?: string
          cant_attend_reason?: string | null
          cant_attend_reason_other?: string | null
          created_at?: string
          id?: string
          reschedule_preference?: string | null
          topics_interest?: string | null
        }
        Relationships: []
      }
      qa_questions: {
        Row: {
          created_at: string
          id: string
          likes: number
          question: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          likes?: number
          question: string
        }
        Update: {
          created_at?: string
          id?: string
          likes?: number
          question?: string
        }
        Relationships: []
      }
      quiz_activity: {
        Row: {
          answered: number
          best_streak: number
          correct_first_try: number
          created_at: string
          device_id: string
          hints_used: number
          id: string
          session_answered: number
          session_first_try: number
          share_stats: boolean
          skipped: number
          streak: number
          unit: string | null
          username: string
          wrong_attempts: number
        }
        ComputedFields: never
        Insert: {
          answered?: number
          best_streak?: number
          correct_first_try?: number
          created_at?: string
          device_id: string
          hints_used?: number
          id?: string
          session_answered?: number
          session_first_try?: number
          share_stats?: boolean
          skipped?: number
          streak?: number
          unit?: string | null
          username: string
          wrong_attempts?: number
        }
        Update: {
          answered?: number
          best_streak?: number
          correct_first_try?: number
          created_at?: string
          device_id?: string
          hints_used?: number
          id?: string
          session_answered?: number
          session_first_try?: number
          share_stats?: boolean
          skipped?: number
          streak?: number
          unit?: string | null
          username?: string
          wrong_attempts?: number
        }
        Relationships: []
      }
      registrations: {
        Row: {
          created_at: string
          email: string
          event_name: string | null
          first_name: string
          grade: string
          how_heard: string | null
          id: string
          last_name: string
          parent_email: string | null
          parent_name: string | null
          questions: string | null
          school: string
          school_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          event_name?: string | null
          first_name: string
          grade?: string
          how_heard?: string | null
          id?: string
          last_name: string
          parent_email?: string | null
          parent_name?: string | null
          questions?: string | null
          school?: string
          school_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          event_name?: string | null
          first_name?: string
          grade?: string
          how_heard?: string | null
          id?: string
          last_name?: string
          parent_email?: string | null
          parent_name?: string | null
          questions?: string | null
          school?: string
          school_id?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          created_at: string
          favorite_lesson: string
          feedback: string
          id: string
          name: string | null
          rating: number
          would_recommend: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          favorite_lesson: string
          feedback: string
          id?: string
          name?: string | null
          rating: number
          would_recommend: string
        }
        Update: {
          created_at?: string
          favorite_lesson?: string
          feedback?: string
          id?: string
          name?: string | null
          rating?: number
          would_recommend?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_qa_questions: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          id: string
          likes: number
          question: string
        }[]
      }
      get_quiz_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: {
          answered: number
          best_streak: number
          correct_first_try: number
          last_active: string
          username: string
        }[]
      }
      is_valid_email: { Args: { _email: string }; Returns: boolean }
      join_biobrainiacs: { Args: { _email: string }; Returns: undefined }
      like_qa_question: { Args: { _id: string }; Returns: number }
      register_biomed_meeting: {
        Args: {
          _comments?: string
          _first_name: string
          _last_name: string
          _school_id: string
        }
        Returns: string
      }
      register_biomedical_innovations: {
        Args: {
          _comments?: string
          _email: string
          _first_name: string
          _grade: string
          _last_name: string
          _school?: string
          _website?: string
        }
        Returns: string
      }
      unlike_qa_question: { Args: { _id: string }; Returns: number }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
