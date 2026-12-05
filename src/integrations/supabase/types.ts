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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      construtoras: {
        Row: {
          autorizacao_status: string
          created_at: string
          id: string
          nome: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          autorizacao_status?: string
          created_at?: string
          id?: string
          nome: string
          slug: string
        }
        Update: {
          autorizacao_status?: string
          created_at?: string
          id?: string
          nome?: string
          slug?: string
        }
        Relationships: []
      }
      empreendimentos: {
        Row: {
          ativo: boolean
          bairro: string
          capa_url: string | null
          cidade: string
          construtora_id: string
          created_at: string
          dorms_max: number | null
          dorms_min: number | null
          endereco: string | null
          fonte_mes: string | null
          galeria: string[]
          id: string
          indisponivel: boolean
          is_demo: boolean
          lazer: string[]
          nome: string
          og_image_url: string | null
          previsao_entrega: string | null
          programa: Database["public"]["Enums"]["programa_hab"]
          registro_incorporacao: string | null
          slug: string
          status_obra: Database["public"]["Enums"]["status_obra"]
          texto_legal: string | null
          tipo: Database["public"]["Enums"]["tipo_imovel"]
          tipologias: NonNullable<Json>
          updated_at: string
          vagas: string | null
          zona: Database["public"]["Enums"]["zona_sp"]
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bairro: string
          capa_url?: string | null
          cidade?: string
          construtora_id: string
          created_at?: string
          dorms_max?: number | null
          dorms_min?: number | null
          endereco?: string | null
          fonte_mes?: string | null
          galeria?: string[]
          id?: string
          indisponivel?: boolean
          is_demo?: boolean
          lazer?: string[]
          nome: string
          og_image_url?: string | null
          previsao_entrega?: string | null
          programa?: Database["public"]["Enums"]["programa_hab"]
          registro_incorporacao?: string | null
          slug: string
          status_obra: Database["public"]["Enums"]["status_obra"]
          texto_legal?: string | null
          tipo?: Database["public"]["Enums"]["tipo_imovel"]
          tipologias?: NonNullable<Json>
          updated_at?: string
          vagas?: string | null
          zona: Database["public"]["Enums"]["zona_sp"]
        }
        Update: {
          ativo?: boolean
          bairro?: string
          capa_url?: string | null
          cidade?: string
          construtora_id?: string
          created_at?: string
          dorms_max?: number | null
          dorms_min?: number | null
          endereco?: string | null
          fonte_mes?: string | null
          galeria?: string[]
          id?: string
          indisponivel?: boolean
          is_demo?: boolean
          lazer?: string[]
          nome?: string
          og_image_url?: string | null
          previsao_entrega?: string | null
          programa?: Database["public"]["Enums"]["programa_hab"]
          registro_incorporacao?: string | null
          slug?: string
          status_obra?: Database["public"]["Enums"]["status_obra"]
          texto_legal?: string | null
          tipo?: Database["public"]["Enums"]["tipo_imovel"]
          tipologias?: NonNullable<Json>
          updated_at?: string
          vagas?: string | null
          zona?: Database["public"]["Enums"]["zona_sp"]
        }
        Relationships: [
          {
            foreignKeyName: "empreendimentos_construtora_id_fkey"
            columns: ["construtora_id"]
            isOneToOne: false
            referencedRelation: "construtoras"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          created_at: string
          empreendimento_id: string | null
          id: string
          landing_path: string | null
          tipo: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empreendimento_id?: string | null
          id?: string
          landing_path?: string | null
          tipo: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          created_at?: string
          empreendimento_id?: string | null
          id?: string
          landing_path?: string | null
          tipo?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eventos_empreendimento_id_fkey"
            columns: ["empreendimento_id"]
            isOneToOne: false
            referencedRelation: "empreendimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_entregas: {
        Row: {
          created_at: string
          destino: string
          enviado_em: string | null
          evento_id: string | null
          id: string
          lead_id: string | null
          payload: NonNullable<Json>
          status: string
          tentativas: number
          ultimo_erro: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destino: string
          enviado_em?: string | null
          evento_id?: string | null
          id?: string
          lead_id?: string | null
          payload: NonNullable<Json>
          status?: string
          tentativas?: number
          ultimo_erro?: string | null
        }
        Update: {
          created_at?: string
          destino?: string
          enviado_em?: string | null
          evento_id?: string | null
          id?: string
          lead_id?: string | null
          payload?: NonNullable<Json>
          status?: string
          tentativas?: number
          ultimo_erro?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_entregas_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_entregas_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          aceite_privacidade: boolean
          codigo_ref: string
          contatado_em: string | null
          created_at: string
          crm_id: string | null
          crm_sincronizado_em: string | null
          email: string | null
          empreendimento_id: string | null
          fbclid: string | null
          gclid: string | null
          id: string
          landing_path: string | null
          mensagem: string | null
          nome: string
          optin_marketing: boolean
          referrer: string | null
          responsavel: string | null
          status: Database["public"]["Enums"]["lead_status"]
          telefone: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          aceite_privacidade?: boolean
          codigo_ref: string
          contatado_em?: string | null
          created_at?: string
          crm_id?: string | null
          crm_sincronizado_em?: string | null
          email?: string | null
          empreendimento_id?: string | null
          fbclid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          mensagem?: string | null
          nome: string
          optin_marketing?: boolean
          referrer?: string | null
          responsavel?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          telefone: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          aceite_privacidade?: boolean
          codigo_ref?: string
          contatado_em?: string | null
          created_at?: string
          crm_id?: string | null
          crm_sincronizado_em?: string | null
          email?: string | null
          empreendimento_id?: string | null
          fbclid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          mensagem?: string | null
          nome?: string
          optin_marketing?: boolean
          referrer?: string | null
          responsavel?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          telefone?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_empreendimento_id_fkey"
            columns: ["empreendimento_id"]
            isOneToOne: false
            referencedRelation: "empreendimentos"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      lead_status: "novo" | "contatado" | "em_atendimento" | "descartado"
      programa_hab: "MCMV" | "HIS" | "Outro"
      status_obra: "Lançamento" | "Em obras" | "Pronto para morar"
      tipo_imovel: "Apartamento" | "Casa" | "Sobrado"
      zona_sp:
        | "Zona Leste"
        | "Zona Oeste"
        | "Zona Sul"
        | "Zona Norte"
        | "Centro"
        | "Grande SP"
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
    Enums: {
      lead_status: ["novo", "contatado", "em_atendimento", "descartado"],
      programa_hab: ["MCMV", "HIS", "Outro"],
      status_obra: ["Lançamento", "Em obras", "Pronto para morar"],
      tipo_imovel: ["Apartamento", "Casa", "Sobrado"],
      zona_sp: [
        "Zona Leste",
        "Zona Oeste",
        "Zona Sul",
        "Zona Norte",
        "Centro",
        "Grande SP",
      ],
    },
  },
} as const
