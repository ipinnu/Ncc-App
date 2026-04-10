export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          full_name: string;
          phone: string | null;
          branch_id: string | null;
          translation_pref: string;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      churches: {
        Row: {
          id: string;
          name: string;
          location: string;
          logo_url: string | null;
          primary_color: string;
        };
        Insert: Omit<Database['public']['Tables']['churches']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['churches']['Insert']>;
      };
      branches: {
        Row: {
          id: string;
          church_id: string;
          name: string;
          address: string;
          pastor: string;
        };
        Insert: Omit<Database['public']['Tables']['branches']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['branches']['Insert']>;
      };
      episodes: {
        Row: {
          id: string;
          church_id: string;
          type: 'sermon' | 'podcast';
          title: string;
          preacher: string;
          description: string | null;
          mux_playback_id: string;
          thumbnail_color: string;
          series_id: string | null;
          duration_seconds: number;
          published_at: string;
        };
        Insert: Omit<Database['public']['Tables']['episodes']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['episodes']['Insert']>;
      };
      series: {
        Row: {
          id: string;
          church_id: string;
          name: string;
          description: string | null;
          artwork_url: string | null;
        };
        Insert: Omit<Database['public']['Tables']['series']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['series']['Insert']>;
      };
      events: {
        Row: {
          id: string;
          church_id: string;
          title: string;
          description: string | null;
          start_time: string;
          end_time: string;
          location: string;
          category: 'Worship' | 'Prayer' | 'Youth' | 'Special' | 'Conference';
          image_url: string | null;
          is_recurring: boolean;
        };
        Insert: Omit<Database['public']['Tables']['events']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['events']['Insert']>;
      };
      event_rsvps: {
        Row: {
          id: string;
          event_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['event_rsvps']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['event_rsvps']['Insert']>;
      };
      ministries: {
        Row: {
          id: string;
          church_id: string;
          name: string;
          description: string;
          icon: string;
          leader_name: string;
          member_count: number;
        };
        Insert: Omit<Database['public']['Tables']['ministries']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['ministries']['Insert']>;
      };
      ministry_members: {
        Row: {
          id: string;
          ministry_id: string;
          user_id: string;
          status: 'pending' | 'approved';
          joined_at: string;
        };
        Insert: Omit<Database['public']['Tables']['ministry_members']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['ministry_members']['Insert']>;
      };
      prayer_requests: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          is_anonymous: boolean;
          is_answered: boolean;
          church_id: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['prayer_requests']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['prayer_requests']['Insert']>;
      };
      prayer_interactions: {
        Row: {
          id: string;
          request_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['prayer_interactions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['prayer_interactions']['Insert']>;
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string;
          content: string;
          type: 'text' | 'scripture' | 'prayer';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['messages']['Insert']>;
      };
      conversations: {
        Row: {
          id: string;
          church_id: string;
          type: 'direct' | 'group';
          name: string | null;
          members: string[];
        };
        Insert: Omit<Database['public']['Tables']['conversations']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['conversations']['Insert']>;
      };
      highlights: {
        Row: {
          id: string;
          user_id: string;
          book: string;
          chapter: number;
          verse: number;
          translation: string;
          color: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['highlights']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['highlights']['Insert']>;
      };
      notes: {
        Row: {
          id: string;
          user_id: string;
          book: string;
          chapter: number;
          verse: number;
          content: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['notes']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['notes']['Insert']>;
      };
      reading_plans: {
        Row: {
          id: string;
          church_id: string;
          name: string;
          description: string;
          days: number;
          plan_data: Json;
        };
        Insert: Omit<Database['public']['Tables']['reading_plans']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['reading_plans']['Insert']>;
      };
      user_reading_progress: {
        Row: {
          id: string;
          user_id: string;
          plan_id: string;
          current_day: number;
          completed_at: string | null;
        };
        Insert: Omit<Database['public']['Tables']['user_reading_progress']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['user_reading_progress']['Insert']>;
      };
      live_services: {
        Row: {
          id: string;
          church_id: string;
          is_live: boolean;
          title: string;
          preacher: string;
          stream_url: string;
          viewer_count: number;
          started_at: string | null;
        };
        Insert: Omit<Database['public']['Tables']['live_services']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['live_services']['Insert']>;
      };
      giving_transactions: {
        Row: {
          id: string;
          user_id: string;
          church_id: string;
          amount: number;
          category: 'Tithe' | 'Offering' | 'Building Fund' | 'Missions' | 'Welfare';
          reference: string;
          status: 'pending' | 'success' | 'failed';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['giving_transactions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['giving_transactions']['Insert']>;
      };
    };
  };
}
