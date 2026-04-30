export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accounts: {
        Row: {
          contract_id: string | null
          created_at: string
          currency: string
          id: string
          owner_user_id: string | null
          type: Database["public"]["Enums"]["account_type"]
        }
        Insert: {
          contract_id?: string | null
          created_at?: string
          currency: string
          id?: string
          owner_user_id?: string | null
          type: Database["public"]["Enums"]["account_type"]
        }
        Update: {
          contract_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          owner_user_id?: string | null
          type?: Database["public"]["Enums"]["account_type"]
        }
        Relationships: [
          {
            foreignKeyName: "accounts_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accounts_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: Database["public"]["Enums"]["user_role"] | null
          created_at: string
          id: number
          payload: Json
          request_id: string | null
          request_ip: unknown
          target_id: string | null
          target_type: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: Database["public"]["Enums"]["user_role"] | null
          created_at?: string
          id?: number
          payload?: Json
          request_id?: string | null
          request_ip?: unknown
          target_id?: string | null
          target_type: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: Database["public"]["Enums"]["user_role"] | null
          created_at?: string
          id?: number
          payload?: Json
          request_id?: string | null
          request_ip?: unknown
          target_id?: string | null
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          contract_id: string
          email: string
          expires_at: string
          id: string
          token_hash: string
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          contract_id: string
          email: string
          expires_at: string
          id?: string
          token_hash: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          contract_id?: string
          email?: string
          expires_at?: string
          id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_invites_accepted_by_fkey"
            columns: ["accepted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_invites_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_milestones: {
        Row: {
          amount_minor: number
          contract_id: string
          due_date: string | null
          id: string
          released_at: string | null
          sequence: number
          status: string
          title: string
        }
        Insert: {
          amount_minor: number
          contract_id: string
          due_date?: string | null
          id?: string
          released_at?: string | null
          sequence: number
          status?: string
          title: string
        }
        Update: {
          amount_minor?: number
          contract_id?: string
          due_date?: string | null
          id?: string
          released_at?: string | null
          sequence?: number
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_milestones_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_versions: {
        Row: {
          body_hash: string
          body_markdown: string
          contract_id: string
          created_at: string
          generated_by: string
          id: string
          prompt_payload: Json
          signed_by_employer_at: string | null
          signed_by_worker_at: string | null
          version_no: number
        }
        Insert: {
          body_hash: string
          body_markdown: string
          contract_id: string
          created_at?: string
          generated_by: string
          id?: string
          prompt_payload: Json
          signed_by_employer_at?: string | null
          signed_by_worker_at?: string | null
          version_no: number
        }
        Update: {
          body_hash?: string
          body_markdown?: string
          contract_id?: string
          created_at?: string
          generated_by?: string
          id?: string
          prompt_payload?: Json
          signed_by_employer_at?: string | null
          signed_by_worker_at?: string | null
          version_no?: number
        }
        Relationships: [
          {
            foreignKeyName: "contract_versions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          activated_at: string | null
          completed_at: string | null
          created_at: string
          currency: string
          current_version_id: string | null
          employer_id: string
          end_date: string | null
          id: string
          job_role: string
          jurisdiction: string
          payment_frequency: Database["public"]["Enums"]["payment_frequency"]
          rate_minor: number
          start_date: string | null
          status: Database["public"]["Enums"]["contract_status"]
          title: string
          worker_id: string | null
          worker_invite_email: string | null
        }
        Insert: {
          activated_at?: string | null
          completed_at?: string | null
          created_at?: string
          currency: string
          current_version_id?: string | null
          employer_id: string
          end_date?: string | null
          id?: string
          job_role: string
          jurisdiction: string
          payment_frequency: Database["public"]["Enums"]["payment_frequency"]
          rate_minor: number
          start_date?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          title: string
          worker_id?: string | null
          worker_invite_email?: string | null
        }
        Update: {
          activated_at?: string | null
          completed_at?: string | null
          created_at?: string
          currency?: string
          current_version_id?: string | null
          employer_id?: string
          end_date?: string | null
          id?: string
          job_role?: string
          jurisdiction?: string
          payment_frequency?: Database["public"]["Enums"]["payment_frequency"]
          rate_minor?: number
          start_date?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          title?: string
          worker_id?: string | null
          worker_invite_email?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_employer_id_fkey"
            columns: ["employer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_current_version"
            columns: ["current_version_id"]
            isOneToOne: false
            referencedRelation: "contract_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      currencies: {
        Row: { code: string; minor_unit_scale: number; symbol: string }
        Insert: { code: string; minor_unit_scale: number; symbol: string }
        Update: { code?: string; minor_unit_scale?: number; symbol?: string }
        Relationships: []
      }
      fx_rates: {
        Row: {
          base: string
          fetched_at: string
          quote: string
          rate_denom: number
          rate_numer: number
          source: string
        }
        Insert: {
          base: string
          fetched_at?: string
          quote: string
          rate_denom: number
          rate_numer: number
          source: string
        }
        Update: {
          base?: string
          fetched_at?: string
          quote?: string
          rate_denom?: number
          rate_numer?: number
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "fx_rates_base_fkey"
            columns: ["base"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "fx_rates_quote_fkey"
            columns: ["quote"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
        ]
      }
      ledger_entries: {
        Row: {
          account_id: string
          amount_minor: number
          created_at: string
          currency: string
          direction: string
          id: number
          transaction_id: string
        }
        Insert: {
          account_id: string
          amount_minor: number
          created_at?: string
          currency: string
          direction: string
          id?: number
          transaction_id: string
        }
        Update: {
          account_id?: string
          amount_minor?: number
          created_at?: string
          currency?: string
          direction?: string
          id?: number
          transaction_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ledger_entries_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "ledger_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      ledger_transactions: {
        Row: {
          contract_id: string | null
          created_at: string
          event_type: Database["public"]["Enums"]["ledger_event_type"]
          external_ref: string | null
          id: string
          initiated_by: string | null
          metadata: Json
        }
        Insert: {
          contract_id?: string | null
          created_at?: string
          event_type: Database["public"]["Enums"]["ledger_event_type"]
          external_ref?: string | null
          id?: string
          initiated_by?: string | null
          metadata?: Json
        }
        Update: {
          contract_id?: string | null
          created_at?: string
          event_type?: Database["public"]["Enums"]["ledger_event_type"]
          external_ref?: string | null
          id?: string
          initiated_by?: string | null
          metadata?: Json
        }
        Relationships: [
          {
            foreignKeyName: "ledger_transactions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_transactions_initiated_by_fkey"
            columns: ["initiated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_minor: number
          contract_id: string
          created_at: string
          currency: string
          id: string
          initiated_by: string
          ledger_tx_id: string | null
          milestone_id: string | null
          released_at: string | null
          status: Database["public"]["Enums"]["payment_status"]
        }
        Insert: {
          amount_minor: number
          contract_id: string
          created_at?: string
          currency: string
          id?: string
          initiated_by: string
          ledger_tx_id?: string | null
          milestone_id?: string | null
          released_at?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Update: {
          amount_minor?: number
          contract_id?: string
          created_at?: string
          currency?: string
          id?: string
          initiated_by?: string
          ledger_tx_id?: string | null
          milestone_id?: string | null
          released_at?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Relationships: [
          {
            foreignKeyName: "payments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_initiated_by_fkey"
            columns: ["initiated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_ledger_tx_id_fkey"
            columns: ["ledger_tx_id"]
            isOneToOne: false
            referencedRelation: "ledger_transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "contract_milestones"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_methods: {
        Row: {
          account_currency: string
          bank_name: string | null
          created_at: string
          id: string
          is_default: boolean
          is_verified: boolean
          kind: Database["public"]["Enums"]["payout_method_kind"]
          label: string
          last_four: string | null
          user_id: string
          vault_secret_ref: string | null
        }
        Insert: {
          account_currency: string
          bank_name?: string | null
          created_at?: string
          id?: string
          is_default?: boolean
          is_verified?: boolean
          kind: Database["public"]["Enums"]["payout_method_kind"]
          label: string
          last_four?: string | null
          user_id: string
          vault_secret_ref?: string | null
        }
        Update: {
          account_currency?: string
          bank_name?: string | null
          created_at?: string
          id?: string
          is_default?: boolean
          is_verified?: boolean
          kind?: Database["public"]["Enums"]["payout_method_kind"]
          label?: string
          last_four?: string | null
          user_id?: string
          vault_secret_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payout_methods_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payouts: {
        Row: {
          amount_minor: number
          created_at: string
          external_ref: string | null
          fee_minor: number
          fx_rate_denom: number | null
          fx_rate_numer: number | null
          hold_tx_id: string | null
          id: string
          payout_method_id: string
          settle_tx_id: string | null
          settled_at: string | null
          source_currency: string
          status: Database["public"]["Enums"]["payout_status"]
          target_currency: string
          user_id: string
        }
        Insert: {
          amount_minor: number
          created_at?: string
          external_ref?: string | null
          fee_minor?: number
          fx_rate_denom?: number | null
          fx_rate_numer?: number | null
          hold_tx_id?: string | null
          id?: string
          payout_method_id: string
          settle_tx_id?: string | null
          settled_at?: string | null
          source_currency: string
          status?: Database["public"]["Enums"]["payout_status"]
          target_currency: string
          user_id: string
        }
        Update: {
          amount_minor?: number
          created_at?: string
          external_ref?: string | null
          fee_minor?: number
          fx_rate_denom?: number | null
          fx_rate_numer?: number | null
          hold_tx_id?: string | null
          id?: string
          payout_method_id?: string
          settle_tx_id?: string | null
          settled_at?: string | null
          source_currency?: string
          status?: Database["public"]["Enums"]["payout_status"]
          target_currency?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payouts_hold_tx_id_fkey"
            columns: ["hold_tx_id"]
            isOneToOne: false
            referencedRelation: "ledger_transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payouts_payout_method_id_fkey"
            columns: ["payout_method_id"]
            isOneToOne: false
            referencedRelation: "payout_methods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payouts_settle_tx_id_fkey"
            columns: ["settle_tx_id"]
            isOneToOne: false
            referencedRelation: "ledger_transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payouts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          country: string | null
          created_at: string
          display_name: string | null
          email: string
          full_name: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
          timezone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          email: string
          full_name: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          email?: string
          full_name?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          timezone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      verification_status: {
        Row: {
          business_kyc: Database["public"]["Enums"]["kyc_status"]
          identity_doc_storage_path: string | null
          identity_kyc: Database["public"]["Enums"]["kyc_status"]
          notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          user_id: string
        }
        Insert: {
          business_kyc?: Database["public"]["Enums"]["kyc_status"]
          identity_doc_storage_path?: string | null
          identity_kyc?: Database["public"]["Enums"]["kyc_status"]
          notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id: string
        }
        Update: {
          business_kyc?: Database["public"]["Enums"]["kyc_status"]
          identity_doc_storage_path?: string | null
          identity_kyc?: Database["public"]["Enums"]["kyc_status"]
          notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "verification_status_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verification_status_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      account_balances: {
        Row: {
          account_id: string | null
          balance_minor: number | null
          contract_id: string | null
          currency: string | null
          owner_user_id: string | null
          type: Database["public"]["Enums"]["account_type"] | null
        }
        Relationships: [
          {
            foreignKeyName: "accounts_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accounts_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      assert_balanced_tx: { Args: { p_tx_id: string }; Returns: undefined }
      assert_ledger_tx_has_two_legs: { Args: { p_tx_id: string }; Returns: undefined }
      assert_non_negative_asset: { Args: { p_account_id: string }; Returns: undefined }
      auth_role: { Args: Record<PropertyKey, never>; Returns: Database["public"]["Enums"]["user_role"] }
    }
    Enums: {
      account_type: "employer_funding" | "contract_escrow" | "worker_wallet" | "platform_fees" | "external_payout"
      contract_status: "draft" | "pending_worker" | "active" | "completed" | "cancelled" | "disputed"
      kyc_status: "unverified" | "pending" | "approved" | "rejected"
      ledger_event_type: "escrow_fund" | "payment_release" | "platform_fee" | "withdrawal_hold" | "withdrawal_settle" | "withdrawal_reverse" | "fx_conversion" | "adjustment"
      payment_frequency: "monthly" | "milestone" | "one_time"
      payment_status: "pending" | "processing" | "released" | "failed" | "reversed"
      payout_method_kind: "bank" | "wise" | "paypal" | "crypto" | "card" | "mobile" | "cash"
      payout_status: "requested" | "processing" | "settled" | "failed" | "cancelled"
      user_role: "employer" | "worker" | "admin"
    }
    CompositeTypes: { [_ in never]: never }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">
type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends { Row: infer R }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends { Row: infer R }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends { Insert: infer I }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Insert: infer I }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends { Update: infer U }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Update: infer U }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      account_type: ["employer_funding", "contract_escrow", "worker_wallet", "platform_fees", "external_payout"],
      contract_status: ["draft", "pending_worker", "active", "completed", "cancelled", "disputed"],
      kyc_status: ["unverified", "pending", "approved", "rejected"],
      ledger_event_type: ["escrow_fund", "payment_release", "platform_fee", "withdrawal_hold", "withdrawal_settle", "withdrawal_reverse", "fx_conversion", "adjustment"],
      payment_frequency: ["monthly", "milestone", "one_time"],
      payment_status: ["pending", "processing", "released", "failed", "reversed"],
      payout_method_kind: ["bank", "wise", "paypal", "crypto", "card", "mobile", "cash"],
      payout_status: ["requested", "processing", "settled", "failed", "cancelled"],
      user_role: ["employer", "worker", "admin"],
    },
  },
} as const
