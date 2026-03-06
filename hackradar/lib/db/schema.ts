import { createClient } from '@supabase/supabase-js'

export type Database = {
    public: {
        Tables: {
            hackathons: {
                Row: {
                    id: string
                    title: string
                    description: string | null
                    url: string
                    source: string | null
                    hackathon_type: string[] | null
                    themes: string[] | null
                    difficulty: string | null
                    country: string | null
                    state: string | null
                    city: string | null
                    is_online: boolean
                    start_date: string | null
                    end_date: string | null
                    registration_deadline: string | null
                    prize_pool: string | null
                    prize_pool_usd: number | null
                    organizer: string | null
                    team_size_min: number | null
                    team_size_max: number | null
                    tags: string[] | null
                    thumbnail_url: string | null
                    is_featured: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: Omit<Database['public']['Tables']['hackathons']['Row'], 'id' | 'created_at' | 'updated_at'>
                Update: Partial<Database['public']['Tables']['hackathons']['Insert']>
            }
            user_preferences: {
                Row: {
                    id: string
                    user_id: string
                    country: string | null
                    state: string | null
                    city: string | null
                    include_online: boolean
                    hackathon_types: string[] | null
                    themes: string[] | null
                    difficulty: string[] | null
                    notify_email: boolean
                    notify_browser: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: Omit<Database['public']['Tables']['user_preferences']['Row'], 'id' | 'created_at' | 'updated_at'>
                Update: Partial<Database['public']['Tables']['user_preferences']['Insert']>
            }
            saved_hackathons: {
                Row: {
                    id: string
                    user_id: string
                    hackathon_id: string
                    saved_at: string
                }
                Insert: Omit<Database['public']['Tables']['saved_hackathons']['Row'], 'id' | 'saved_at'>
            }
        }
    }
}

// Client-side singleton
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy_anon_key'

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Server-side (Service Role required for backend cron operations)
export const getServiceSupabase = () => {
    return createClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321',
        process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy_service_key',
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false
            }
        }
    )
}
