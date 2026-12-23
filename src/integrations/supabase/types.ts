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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      business_settings: {
        Row: {
          address_ar: string | null
          address_en: string | null
          city_ar: string | null
          city_en: string | null
          created_at: string
          email: string | null
          id: string
          legal_name_ar: string
          name_en: string
          phone: string | null
          postal_code: string | null
          registration_label_confirmed: boolean
          registration_number: string | null
          singleton: boolean
          social_links: NonNullable<Json>
          updated_at: string
          vat_number: string | null
          vat_registered: boolean
          whatsapp: string | null
          whatsapp_verified: boolean
          working_hours_ar: string | null
          working_hours_en: string | null
        }
        ComputedFields: never
        Insert: {
          address_ar?: string | null
          address_en?: string | null
          city_ar?: string | null
          city_en?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name_ar: string
          name_en: string
          phone?: string | null
          postal_code?: string | null
          registration_label_confirmed?: boolean
          registration_number?: string | null
          singleton?: boolean
          social_links?: NonNullable<Json>
          updated_at?: string
          vat_number?: string | null
          vat_registered?: boolean
          whatsapp?: string | null
          whatsapp_verified?: boolean
          working_hours_ar?: string | null
          working_hours_en?: string | null
        }
        Update: {
          address_ar?: string | null
          address_en?: string | null
          city_ar?: string | null
          city_en?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name_ar?: string
          name_en?: string
          phone?: string | null
          postal_code?: string | null
          registration_label_confirmed?: boolean
          registration_number?: string | null
          singleton?: boolean
          social_links?: NonNullable<Json>
          updated_at?: string
          vat_number?: string | null
          vat_registered?: boolean
          whatsapp?: string | null
          whatsapp_verified?: boolean
          working_hours_ar?: string | null
          working_hours_en?: string | null
        }
        Relationships: []
      }
      consent_records: {
        Row: {
          consent_text: string
          consent_type: string
          contact_message_id: string | null
          created_at: string
          granted: boolean
          id: string
          language: string
          lead_id: string | null
        }
        ComputedFields: never
        Insert: {
          consent_text: string
          consent_type: string
          contact_message_id?: string | null
          created_at?: string
          granted: boolean
          id?: string
          language?: string
          lead_id?: string | null
        }
        Update: {
          consent_text?: string
          consent_type?: string
          contact_message_id?: string | null
          created_at?: string
          granted?: boolean
          id?: string
          language?: string
          lead_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consent_records_contact_message_id_fkey"
            columns: ["contact_message_id"]
            isOneToOne: false
            referencedRelation: "contact_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consent_records_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          language: string
          message: string
          name: string
          phone: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          language?: string
          message: string
          name: string
          phone?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          language?: string
          message?: string
          name?: string
          phone?: string | null
          subject?: string | null
        }
        Relationships: []
      }
      follow_up_tasks: {
        Row: {
          assigned_to: string | null
          created_at: string
          due_at: string
          id: string
          lead_id: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          due_at: string
          id?: string
          lead_id: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          due_at?: string
          id?: string
          lead_id?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "follow_up_tasks_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          assigned_to: string | null
          branches: number | null
          city: string | null
          company_name: string
          contact_person: string
          created_at: string
          devices: number | null
          email: string
          employees: number | null
          estimated_monthly_revenue_minor: number | null
          id: string
          industry: string | null
          job_title: string | null
          language: string
          last_contact_at: string | null
          loss_reason: string | null
          next_follow_up_at: string | null
          notes: string | null
          other_requirements: string | null
          pain_points: string | null
          phone: string
          preferred_contact_time: string | null
          recommended_plan_slug: string | null
          reference: string
          requested_services: string[]
          source: string
          stage: string
          updated_at: string
          win_reason: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          branches?: number | null
          city?: string | null
          company_name: string
          contact_person: string
          created_at?: string
          devices?: number | null
          email: string
          employees?: number | null
          estimated_monthly_revenue_minor?: number | null
          id?: string
          industry?: string | null
          job_title?: string | null
          language?: string
          last_contact_at?: string | null
          loss_reason?: string | null
          next_follow_up_at?: string | null
          notes?: string | null
          other_requirements?: string | null
          pain_points?: string | null
          phone: string
          preferred_contact_time?: string | null
          recommended_plan_slug?: string | null
          reference: string
          requested_services?: string[]
          source?: string
          stage?: string
          updated_at?: string
          win_reason?: string | null
        }
        Update: {
          assigned_to?: string | null
          branches?: number | null
          city?: string | null
          company_name?: string
          contact_person?: string
          created_at?: string
          devices?: number | null
          email?: string
          employees?: number | null
          estimated_monthly_revenue_minor?: number | null
          id?: string
          industry?: string | null
          job_title?: string | null
          language?: string
          last_contact_at?: string | null
          loss_reason?: string | null
          next_follow_up_at?: string | null
          notes?: string | null
          other_requirements?: string | null
          pain_points?: string | null
          phone?: string
          preferred_contact_time?: string | null
          recommended_plan_slug?: string | null
          reference?: string
          requested_services?: string[]
          source?: string
          stage?: string
          updated_at?: string
          win_reason?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          payload: NonNullable<Json>
          read_at: string | null
          recipient_user_id: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          read_at?: string | null
          recipient_user_id?: string | null
          title: string
          type: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          read_at?: string | null
          recipient_user_id?: string | null
          title?: string
          type?: string
        }
        Relationships: []
      }
      plan_features: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_included: boolean
          plan_id: string
          text_ar: string
          text_en: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_included?: boolean
          plan_id: string
          text_ar: string
          text_en: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_included?: boolean
          plan_id?: string
          text_ar?: string
          text_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_features_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_prices: {
        Row: {
          amount_minor: number
          billing_period: string
          created_at: string
          currency: string
          id: string
          is_active: boolean
          plan_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_minor: number
          billing_period: string
          created_at?: string
          currency?: string
          id?: string
          is_active?: boolean
          plan_id: string
          updated_at?: string
        }
        Update: {
          amount_minor?: number
          billing_period?: string
          created_at?: string
          currency?: string
          id?: string
          is_active?: boolean
          plan_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_prices_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          allow_direct_purchase: boolean
          annual_discount_active: boolean
          branch_limit: number | null
          created_at: string
          description_ar: string
          description_en: string
          device_limit: number | null
          display_order: number
          id: string
          is_active: boolean
          is_featured: boolean
          name_ar: string
          name_en: string
          remote_hours_per_month: number | null
          require_quotation: boolean
          response_target_ar: string | null
          response_target_en: string | null
          slug: string
          updated_at: string
          visits_ar: string | null
          visits_en: string | null
        }
        ComputedFields: never
        Insert: {
          allow_direct_purchase?: boolean
          annual_discount_active?: boolean
          branch_limit?: number | null
          created_at?: string
          description_ar?: string
          description_en?: string
          device_limit?: number | null
          display_order?: number
          id?: string
          is_active?: boolean
          is_featured?: boolean
          name_ar: string
          name_en: string
          remote_hours_per_month?: number | null
          require_quotation?: boolean
          response_target_ar?: string | null
          response_target_en?: string | null
          slug: string
          updated_at?: string
          visits_ar?: string | null
          visits_en?: string | null
        }
        Update: {
          allow_direct_purchase?: boolean
          annual_discount_active?: boolean
          branch_limit?: number | null
          created_at?: string
          description_ar?: string
          description_en?: string
          device_limit?: number | null
          display_order?: number
          id?: string
          is_active?: boolean
          is_featured?: boolean
          name_ar?: string
          name_en?: string
          remote_hours_per_month?: number | null
          require_quotation?: boolean
          response_target_ar?: string | null
          response_target_en?: string | null
          slug?: string
          updated_at?: string
          visits_ar?: string | null
          visits_en?: string | null
        }
        Relationships: []
      }
      verification_certificates: {
        Row: {
          certificate_number: string | null
          certificate_url: string | null
          created_at: string
          expiry_date: string | null
          id: string
          issue_date: string | null
          show_certificate_number: boolean
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certificate_number?: string | null
          certificate_url?: string | null
          created_at?: string
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          show_certificate_number?: boolean
          status?: string
          updated_at?: string
        }
        Update: {
          certificate_number?: string | null
          certificate_url?: string | null
          created_at?: string
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          show_certificate_number?: boolean
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      verification_records: {
        Row: {
          application_date: string | null
          application_reference: string | null
          created_at: string
          file_content: string | null
          file_name: string | null
          id: string
          is_published: boolean
          meta_content: string | null
          meta_name: string | null
          method: string
          status: string
          ttl_instruction: string | null
          txt_host: string | null
          txt_value: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_date?: string | null
          application_reference?: string | null
          created_at?: string
          file_content?: string | null
          file_name?: string | null
          id?: string
          is_published?: boolean
          meta_content?: string | null
          meta_name?: string | null
          method: string
          status?: string
          ttl_instruction?: string | null
          txt_host?: string | null
          txt_value?: string | null
          updated_at?: string
        }
        Update: {
          application_date?: string | null
          application_reference?: string | null
          created_at?: string
          file_content?: string | null
          file_name?: string | null
          id?: string
          is_published?: boolean
          meta_content?: string | null
          meta_name?: string | null
          method?: string
          status?: string
          ttl_instruction?: string | null
          txt_host?: string | null
          txt_value?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
