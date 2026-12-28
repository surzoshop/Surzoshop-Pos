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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      attendance: {
        Row: {
          check_in: string | null
          check_out: string | null
          created_at: string
          date: string
          id: string
          notes: string | null
          shop_id: string | null
          staff_id: string
          status: Database["public"]["Enums"]["attendance_status"]
        }
        ComputedFields: never
        Insert: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          shop_id?: string | null
          staff_id: string
          status?: Database["public"]["Enums"]["attendance_status"]
        }
        Update: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          shop_id?: string | null
          staff_id?: string
          status?: Database["public"]["Enums"]["attendance_status"]
        }
        Relationships: [
          {
            foreignKeyName: "attendance_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_book: {
        Row: {
          amount: number
          category: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          entry_date: string
          entry_type: string
          id: string
          notes: string | null
          party_name: string | null
          payment_method: string | null
          rating: Database["public"]["Enums"]["customer_rating"] | null
          reference_no: string | null
          remark: string | null
          shop_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          entry_date?: string
          entry_type: string
          id?: string
          notes?: string | null
          party_name?: string | null
          payment_method?: string | null
          rating?: Database["public"]["Enums"]["customer_rating"] | null
          reference_no?: string | null
          remark?: string | null
          shop_id?: string | null
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          entry_date?: string
          entry_type?: string
          id?: string
          notes?: string | null
          party_name?: string | null
          payment_method?: string | null
          rating?: Database["public"]["Enums"]["customer_rating"] | null
          reference_no?: string | null
          remark?: string | null
          shop_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cash_book_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          shop_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          shop_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          shop_id?: string | null
        }
        Relationships: []
      }
      customers: {
        Row: {
          address: string | null
          alt_phone: string | null
          created_at: string
          id: string
          monthly_income: number | null
          name: string
          nid: string | null
          nid_back_url: string | null
          nid_front_url: string | null
          occupation: string | null
          permanent_address: string | null
          phone: string | null
          photo_url: string | null
          present_address: string | null
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          alt_phone?: string | null
          created_at?: string
          id?: string
          monthly_income?: number | null
          name: string
          nid?: string | null
          nid_back_url?: string | null
          nid_front_url?: string | null
          occupation?: string | null
          permanent_address?: string | null
          phone?: string | null
          photo_url?: string | null
          present_address?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          alt_phone?: string | null
          created_at?: string
          id?: string
          monthly_income?: number | null
          name?: string
          nid?: string | null
          nid_back_url?: string | null
          nid_front_url?: string | null
          occupation?: string | null
          permanent_address?: string | null
          phone?: string | null
          photo_url?: string | null
          present_address?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      daily_closings: {
        Row: {
          carry_forward: number
          close_date: string
          closed_by: string | null
          closing_amount: number
          created_at: string
          expense_total: number
          id: string
          notes: string | null
          sales_cash: number
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          carry_forward?: number
          close_date: string
          closed_by?: string | null
          closing_amount?: number
          created_at?: string
          expense_total?: number
          id?: string
          notes?: string | null
          sales_cash?: number
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          carry_forward?: number
          close_date?: string
          closed_by?: string | null
          closing_amount?: number
          created_at?: string
          expense_total?: number
          id?: string
          notes?: string | null
          sales_cash?: number
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_closings_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          shop_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          shop_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          shop_id?: string | null
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          created_by: string | null
          expense_date: string
          id: string
          notes: string | null
          payment_method: string | null
          shop_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          expense_date?: string
          id?: string
          notes?: string | null
          payment_method?: string | null
          shop_id?: string | null
          title: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          expense_date?: string
          id?: string
          notes?: string | null
          payment_method?: string | null
          shop_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      guarantors: {
        Row: {
          address: string | null
          created_at: string
          customer_id: string | null
          id: string
          name: string
          nid: string | null
          nid_back_url: string | null
          nid_front_url: string | null
          phone: string | null
          photo_url: string | null
          relation: string | null
          sale_id: string | null
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          customer_id?: string | null
          id?: string
          name: string
          nid?: string | null
          nid_back_url?: string | null
          nid_front_url?: string | null
          phone?: string | null
          photo_url?: string | null
          relation?: string | null
          sale_id?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          customer_id?: string | null
          id?: string
          name?: string
          nid?: string | null
          nid_back_url?: string | null
          nid_front_url?: string | null
          phone?: string | null
          photo_url?: string | null
          relation?: string | null
          sale_id?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guarantors_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      installment_payments: {
        Row: {
          amount: number
          id: string
          installment_id: string
          note: string | null
          paid_at: string
          rating: Database["public"]["Enums"]["customer_rating"] | null
          received_by: string | null
          remark: string | null
          shop_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          id?: string
          installment_id: string
          note?: string | null
          paid_at?: string
          rating?: Database["public"]["Enums"]["customer_rating"] | null
          received_by?: string | null
          remark?: string | null
          shop_id?: string | null
        }
        Update: {
          amount?: number
          id?: string
          installment_id?: string
          note?: string | null
          paid_at?: string
          rating?: Database["public"]["Enums"]["customer_rating"] | null
          received_by?: string | null
          remark?: string | null
          shop_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "installment_payments_installment_id_fkey"
            columns: ["installment_id"]
            isOneToOne: false
            referencedRelation: "installments"
            referencedColumns: ["id"]
          },
        ]
      }
      installments: {
        Row: {
          amount: number
          created_at: string
          due_date: string
          id: string
          installment_no: number
          paid_amount: number
          sale_id: string
          shop_id: string | null
          status: Database["public"]["Enums"]["installment_status"]
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          due_date: string
          id?: string
          installment_no: number
          paid_amount?: number
          sale_id: string
          shop_id?: string | null
          status?: Database["public"]["Enums"]["installment_status"]
        }
        Update: {
          amount?: number
          created_at?: string
          due_date?: string
          id?: string
          installment_no?: number
          paid_amount?: number
          sale_id?: string
          shop_id?: string | null
          status?: Database["public"]["Enums"]["installment_status"]
        }
        Relationships: [
          {
            foreignKeyName: "installments_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          barcode: string | null
          category_id: string | null
          cost: number
          created_at: string
          credit_extra: number
          has_warranty: boolean
          id: string
          image_url: string | null
          installment_extra: number
          is_active: boolean
          low_stock_threshold: number
          name: string
          price: number
          shop_id: string | null
          sku: string | null
          stock: number
          supplier_voucher: string | null
          unit: string | null
          updated_at: string
          warranty_months: number | null
        }
        ComputedFields: never
        Insert: {
          barcode?: string | null
          category_id?: string | null
          cost?: number
          created_at?: string
          credit_extra?: number
          has_warranty?: boolean
          id?: string
          image_url?: string | null
          installment_extra?: number
          is_active?: boolean
          low_stock_threshold?: number
          name: string
          price?: number
          shop_id?: string | null
          sku?: string | null
          stock?: number
          supplier_voucher?: string | null
          unit?: string | null
          updated_at?: string
          warranty_months?: number | null
        }
        Update: {
          barcode?: string | null
          category_id?: string | null
          cost?: number
          created_at?: string
          credit_extra?: number
          has_warranty?: boolean
          id?: string
          image_url?: string | null
          installment_extra?: number
          is_active?: boolean
          low_stock_threshold?: number
          name?: string
          price?: number
          shop_id?: string | null
          sku?: string | null
          stock?: number
          supplier_voucher?: string | null
          unit?: string | null
          updated_at?: string
          warranty_months?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      purchase_items: {
        Row: {
          created_at: string
          id: string
          product_id: string
          product_name: string
          purchase_id: string
          qty: number
          shop_id: string | null
          subtotal: number
          unit_cost: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          product_name: string
          purchase_id: string
          qty: number
          shop_id?: string | null
          subtotal: number
          unit_cost: number
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          product_name?: string
          purchase_id?: string
          qty?: number
          shop_id?: string | null
          subtotal?: number
          unit_cost?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_items_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_payments: {
        Row: {
          amount: number
          created_by: string | null
          id: string
          note: string | null
          paid_at: string
          payment_method: string | null
          purchase_id: string
          shop_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_by?: string | null
          id?: string
          note?: string | null
          paid_at?: string
          payment_method?: string | null
          purchase_id: string
          shop_id?: string | null
        }
        Update: {
          amount?: number
          created_by?: string | null
          id?: string
          note?: string | null
          paid_at?: string
          payment_method?: string | null
          purchase_id?: string
          shop_id?: string | null
        }
        Relationships: []
      }
      purchases: {
        Row: {
          bill_no: string
          created_at: string
          created_by: string | null
          discount: number
          due: number
          id: string
          notes: string | null
          paid: number
          shop_id: string | null
          subtotal: number
          supplier_id: string | null
          total: number
        }
        ComputedFields: never
        Insert: {
          bill_no?: string
          created_at?: string
          created_by?: string | null
          discount?: number
          due?: number
          id?: string
          notes?: string | null
          paid?: number
          shop_id?: string | null
          subtotal?: number
          supplier_id?: string | null
          total?: number
        }
        Update: {
          bill_no?: string
          created_at?: string
          created_by?: string | null
          discount?: number
          due?: number
          id?: string
          notes?: string | null
          paid?: number
          shop_id?: string | null
          subtotal?: number
          supplier_id?: string | null
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchases_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_items: {
        Row: {
          created_at: string
          id: string
          product_id: string
          product_name: string
          qty: number
          sale_id: string
          shop_id: string | null
          subtotal: number
          unit_price: number
          warranty_months: number | null
          warranty_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          product_name: string
          qty: number
          sale_id: string
          shop_id?: string | null
          subtotal: number
          unit_price: number
          warranty_months?: number | null
          warranty_until?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          product_name?: string
          qty?: number
          sale_id?: string
          shop_id?: string | null
          subtotal?: number
          unit_price?: number
          warranty_months?: number | null
          warranty_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sales: {
        Row: {
          agreement_url: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          discount: number
          down_payment: number
          due: number
          emi_amount: number | null
          extra_charge: number
          guarantor_id: string | null
          id: string
          interest_rate: number
          invoice_no: string
          late_fee_per_day: number
          notes: string | null
          paid: number
          payment_type: Database["public"]["Enums"]["payment_type"]
          shop_id: string | null
          status: Database["public"]["Enums"]["sale_status"]
          subtotal: number
          tenure_months: number | null
          total: number
        }
        ComputedFields: never
        Insert: {
          agreement_url?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          discount?: number
          down_payment?: number
          due?: number
          emi_amount?: number | null
          extra_charge?: number
          guarantor_id?: string | null
          id?: string
          interest_rate?: number
          invoice_no?: string
          late_fee_per_day?: number
          notes?: string | null
          paid?: number
          payment_type?: Database["public"]["Enums"]["payment_type"]
          shop_id?: string | null
          status?: Database["public"]["Enums"]["sale_status"]
          subtotal?: number
          tenure_months?: number | null
          total?: number
        }
        Update: {
          agreement_url?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          discount?: number
          down_payment?: number
          due?: number
          emi_amount?: number | null
          extra_charge?: number
          guarantor_id?: string | null
          id?: string
          interest_rate?: number
          invoice_no?: string
          late_fee_per_day?: number
          notes?: string | null
          paid?: number
          payment_type?: Database["public"]["Enums"]["payment_type"]
          shop_id?: string | null
          status?: Database["public"]["Enums"]["sale_status"]
          subtotal?: number
          tenure_months?: number | null
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "sales_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_guarantor_id_fkey"
            columns: ["guarantor_id"]
            isOneToOne: false
            referencedRelation: "guarantors"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_return_items: {
        Row: {
          created_at: string
          id: string
          product_id: string
          product_name: string
          qty: number
          return_id: string
          shop_id: string | null
          subtotal: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          product_name: string
          qty: number
          return_id: string
          shop_id?: string | null
          subtotal: number
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          product_name?: string
          qty?: number
          return_id?: string
          shop_id?: string | null
          subtotal?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "sales_return_items_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "sales_returns"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_returns: {
        Row: {
          created_at: string
          created_by: string | null
          customer_id: string | null
          customer_name: string | null
          deduction_amount: number | null
          id: string
          invoice_no: string | null
          reason: string | null
          refund_amount: number
          return_no: string
          sale_id: string | null
          shop_id: string | null
          total_amount: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          customer_name?: string | null
          deduction_amount?: number | null
          id?: string
          invoice_no?: string | null
          reason?: string | null
          refund_amount?: number
          return_no?: string
          sale_id?: string | null
          shop_id?: string | null
          total_amount?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          customer_name?: string | null
          deduction_amount?: number | null
          id?: string
          invoice_no?: string | null
          reason?: string | null
          refund_amount?: number
          return_no?: string
          sale_id?: string | null
          shop_id?: string | null
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "sales_returns_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_users: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          is_active: boolean
          permissions: NonNullable<Json>
          shop_id: string
          staff_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          permissions?: NonNullable<Json>
          shop_id: string
          staff_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          permissions?: NonNullable<Json>
          shop_id?: string
          staff_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_users_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      shops: {
        Row: {
          address: string | null
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          owner_id: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          owner_id?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          owner_id?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      staff: {
        Row: {
          address: string | null
          created_at: string
          id: string
          is_active: boolean
          joined_at: string | null
          name: string
          nid: string | null
          phone: string | null
          position: string | null
          salary: number
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          joined_at?: string | null
          name: string
          nid?: string | null
          phone?: string | null
          position?: string | null
          salary?: number
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          joined_at?: string | null
          name?: string
          nid?: string | null
          phone?: string | null
          position?: string | null
          salary?: number
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      staff_access: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          login_identifier: string | null
          permissions: NonNullable<Json>
          staff_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          login_identifier?: string | null
          permissions?: NonNullable<Json>
          staff_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          login_identifier?: string | null
          permissions?: NonNullable<Json>
          staff_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      staff_activity_logs: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          meta: NonNullable<Json>
          shop_id: string | null
          staff_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          meta?: NonNullable<Json>
          shop_id?: string | null
          staff_id?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          meta?: NonNullable<Json>
          shop_id?: string | null
          staff_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      stock_adjustments: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          product_id: string
          product_name: string
          qty: number
          reason: string | null
          shop_id: string | null
          type: Database["public"]["Enums"]["adjustment_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          product_id: string
          product_name: string
          qty: number
          reason?: string | null
          shop_id?: string | null
          type: Database["public"]["Enums"]["adjustment_type"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          product_id?: string
          product_name?: string
          qty?: number
          reason?: string | null
          shop_id?: string | null
          type?: Database["public"]["Enums"]["adjustment_type"]
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          address: string | null
          contact_person: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          opening_balance: number
          phone: string | null
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          contact_person?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          opening_balance?: number
          phone?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          contact_person?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          opening_balance?: number
          phone?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      telegram_dedupe: {
        Row: {
          created_at: string
          key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
        }
        Update: {
          created_at?: string
          key?: string
        }
        Relationships: []
      }
      telegram_link_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          used: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string
          used?: boolean
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          used?: boolean
          user_id?: string
        }
        Relationships: []
      }
      telegram_subscribers: {
        Row: {
          chat_id: number
          created_at: string
          first_name: string | null
          id: string
          is_active: boolean
          link_code: string | null
          notify_all: boolean
          updated_at: string
          user_id: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          link_code?: string | null
          notify_all?: boolean
          updated_at?: string
          user_id?: string | null
          username?: string | null
        }
        Update: {
          chat_id?: number
          created_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          link_code?: string | null
          notify_all?: boolean
          updated_at?: string
          user_id?: string | null
          username?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_delete_installment: {
        Args: { _installment_id: string }
        Returns: undefined
      }
      admin_delete_installment_plan: {
        Args: { _sale_id: string }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      next_barcode_serial: { Args: Record<PropertyKey, never>; Returns: number }
      recompute_purchase_totals: {
        Args: { _purchase_id: string }
        Returns: undefined
      }
      user_can_access_shop: {
        Args: { _shop_id: string; _user_id: string }
        Returns: boolean
      }
      user_in_shop: {
        Args: { _shop_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      adjustment_type:
        | "damage"
        | "return"
        | "count"
        | "transfer_in"
        | "transfer_out"
      app_role: "admin" | "cashier" | "super_admin" | "staff"
      attendance_status: "present" | "absent" | "leave" | "half_day"
      customer_rating: "good" | "neutral" | "bad"
      installment_status: "pending" | "paid" | "overdue"
      payment_type: "cash" | "installment"
      sale_status: "completed" | "partial" | "cancelled"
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
      adjustment_type: [
        "damage",
        "return",
        "count",
        "transfer_in",
        "transfer_out",
      ],
      app_role: ["admin", "cashier", "super_admin", "staff"],
      attendance_status: ["present", "absent", "leave", "half_day"],
      customer_rating: ["good", "neutral", "bad"],
      installment_status: ["pending", "paid", "overdue"],
      payment_type: ["cash", "installment"],
      sale_status: ["completed", "partial", "cancelled"],
    },
  },
} as const
