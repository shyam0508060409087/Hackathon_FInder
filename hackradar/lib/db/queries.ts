import { supabase, getServiceSupabase } from './schema'
import { Hackathon } from '../types/hackathon'

// --- Hackathon Queries ---

export async function getHackathons(filters?: {
    themes?: string[]
    types?: string[]
    country?: string
    is_online?: boolean
    search?: string
}) {
    let query = supabase.from('hackathons').select('*')

    if (filters?.country) {
        // If online is also checked, use OR logic
        if (filters.is_online) {
            query = query.or(`country.eq.${filters.country},is_online.eq.true`)
        } else {
            query = query.eq('country', filters.country)
        }
    } else if (filters?.is_online) {
        query = query.eq('is_online', true)
    }

    if (filters?.themes && filters.themes.length > 0) {
        query = query.contains('themes', filters.themes)
    }

    if (filters?.types && filters.types.length > 0) {
        query = query.overlaps('hackathon_type', filters.types)
    }

    if (filters?.search) {
        query = query.ilike('title', `%${filters.search}%`)
    }

    // Ensure we only get upcoming/ongoing hackathons by default
    query = query.gte('end_date', new Date().toISOString())
    query = query.order('start_date', { ascending: true })

    const { data, error } = await query.limit(50)
    if (error) throw error
    return data as Hackathon[]
}

// For Cron Job Data Ingestion (requires Service Role)
export async function insertHackathons(hackathons: any[]) {
    const serviceClient = getServiceSupabase()
    const { data, error } = await serviceClient
        .from('hackathons')
        .upsert(hackathons, { onConflict: 'url' })
        .select()

    if (error) throw error
    return data
}

export async function getExistingUrls() {
    const serviceClient = getServiceSupabase()
    const { data, error } = await serviceClient
        .from('hackathons')
        .select('url')

    if (error) throw error
    return new Set(data.map(h => h.url))
}

// --- User Preferences Queries ---

export async function getUserPreferences(userId: string) {
    const { data, error } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', userId)
        .single()

    if (error && error.code !== 'PGRST116') throw error // PGRST116 is 'not found'
    return data
}

export async function upsertUserPreferences(userId: string, prefs: any) {
    const { data, error } = await supabase
        .from('user_preferences')
        .upsert({ user_id: userId, ...prefs })
        .select()
        .single()

    if (error) throw error
    return data
}

// --- Saved Hackathons Queries ---

export async function toggleSavedHackathon(userId: string, hackathonId: string) {
    // Check if saved
    const { data: existing } = await supabase
        .from('saved_hackathons')
        .select('id')
        .eq('user_id', userId)
        .eq('hackathon_id', hackathonId)
        .single()

    if (existing) {
        // Unsave
        const { error } = await supabase
            .from('saved_hackathons')
            .delete()
            .eq('id', existing.id)
        if (error) throw error
        return false // not saved anymore
    } else {
        // Save
        const { error } = await supabase
            .from('saved_hackathons')
            .insert({ user_id: userId, hackathon_id: hackathonId })
        if (error) throw error
        return true // now saved
    }
}

export async function getSavedHackathons(userId: string) {
    const { data, error } = await supabase
        .from('saved_hackathons')
        .select('hackathon_id, hackathons(*)')
        .eq('user_id', userId)

    if (error) throw error
    return data.map(d => d.hackathons) as Hackathon[]
}
