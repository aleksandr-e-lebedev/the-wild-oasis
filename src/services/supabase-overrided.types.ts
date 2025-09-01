// https://supabase.com/docs/reference/javascript/typescript-support#helper-types-for-tables-and-joins
import type { MergeDeep } from 'type-fest';

import type { Database as DatabaseGenerated } from './supabase-generated.types';

export type { Json } from './supabase-generated.types';

export type Database = MergeDeep<
  DatabaseGenerated,
  {
    public: {
      Tables: {
        bookings: {
          Row: {
            cabinId: number; // Foreign key relation: cabinId -> public.cabins.id
            cabinPrice: number;
            created_at: string;
            endDate: string;
            extrasPrice: number;
            guestId: number; // Foreign key relation: guestId -> public.guests.id
            hasBreakfast: boolean;
            id: number; // Primary key
            isPaid: boolean;
            numGuests: number;
            numNights: number;
            observations: string | null;
            startDate: string;
            // status: string;
            status: 'unconfirmed' | 'checked-in' | 'checked-out';
            totalPrice: number;
          };
          // Insert не переопределял. Пока еще не работали в проекте над фичей создания booking'а
          Insert: {
            cabinId?: number | null;
            cabinPrice?: number | null;
            created_at?: string;
            endDate?: string | null;
            extrasPrice?: number | null;
            guestId?: number | null;
            hasBreakfast?: boolean | null;
            id?: number;
            isPaid?: boolean | null;
            numGuests?: number | null;
            numNights?: number | null;
            observations?: string | null;
            startDate?: string | null;
            status?: string | null;
            totalPrice?: number | null;
          };
          // Update не переопределял. Пока еще не работали в проекте над фичей обновления booking'а
          Update: {
            cabinId?: number | null;
            cabinPrice?: number | null;
            created_at?: string;
            endDate?: string | null;
            extrasPrice?: number | null;
            guestId?: number | null;
            hasBreakfast?: boolean | null;
            id?: number;
            isPaid?: boolean | null;
            numGuests?: number | null;
            numNights?: number | null;
            observations?: string | null;
            startDate?: string | null;
            status?: string | null;
            totalPrice?: number | null;
          };
          // Relationships переопределять не нужно
          // Relationships: [
          //   {
          //     foreignKeyName: 'bookings_cabinId_fkey';
          //     columns: ['cabinId'];
          //     isOneToOne: false;
          //     referencedRelation: 'cabins';
          //     referencedColumns: ['id'];
          //   },
          //   {
          //     foreignKeyName: 'bookings_guestId_fkey';
          //     columns: ['guestId'];
          //     isOneToOne: false;
          //     referencedRelation: 'guests';
          //     referencedColumns: ['id'];
          //   },
          // ];
        };
        cabins: {
          Row: {
            created_at: string;
            description: string;
            discount: number;
            id: number;
            image: string;
            maxCapacity: number;
            name: string;
            regularPrice: number;
          };
          Insert: {
            created_at?: string; // Supabase create this field automatically
            description: string;
            discount: number;
            id?: number; // Supabase create this field automatically
            image: string; // Image URL
            maxCapacity: number;
            name: string;
            regularPrice: number;
          };
          Update: {
            created_at?: string; // There is no need to update this field
            description?: string;
            discount?: number;
            id?: number; // There is no need to update this field
            image?: string;
            maxCapacity?: number;
            name?: string;
            regularPrice?: number;
          };
          // Relationships переопределять не нужно
          // Relationships: [];
        };
        guests: {
          Row: {
            countryFlag: string;
            created_at: string;
            email: string;
            fullName: string;
            id: number;
            nationalID: string;
            nationality: string;
          };
          Insert: {
            countryFlag: string;
            created_at: string;
            email: string;
            fullName: string;
            id?: number; // Supabase create this field automatically
            nationalID: string;
            nationality: string;
          };
          // Не переопределял. Не работали над этой фичей в проекте
          Update: {
            countryFlag?: string | null;
            created_at?: string;
            email?: string | null;
            fullName?: string | null;
            id?: number;
            nationalID?: string | null;
            nationality?: string | null;
          };
          // Relationships переопределять не нужно
          // Relationships: [];
        };
        settings: {
          Row: {
            breakfastPrice: number;
            created_at: string;
            id: number;
            maxBookingLength: number;
            maxGuestsPerBooking: number;
            minBookingLength: number;
          };
          // Скорее всего эта операция с DataBase не нужна
          Insert: {
            breakfastPrice?: number | null;
            created_at?: string;
            id?: number;
            maxBookingLength?: number | null;
            maxGuestsPerBooking?: number | null;
            minBookingLength?: number | null;
          };
          Update: {
            breakfastPrice?: number;
            created_at?: string;
            id?: number;
            maxBookingLength?: number;
            maxGuestsPerBooking?: number;
            minBookingLength?: number;
          };
          // Relationships переопределять не нужно
          // Relationships: [];
        };
      };
      // Переопределять не нужно
      // Views: {
      //   [_ in never]: never;
      // };
      // Переопределять не нужно
      // Functions: {
      //   [_ in never]: never;
      // };
      // Переопределять не нужно
      // Enums: {
      //   [_ in never]: never;
      // };
      // Переопределять не нужно
      // CompositeTypes: {
      //   [_ in never]: never;
      // };
    };
  }
>;

// The next types are the same as in the 'supabase-generated.types.ts' file

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  'public'
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
    | keyof DefaultSchema['CompositeTypes']
      | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const;
