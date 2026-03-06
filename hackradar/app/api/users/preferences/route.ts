import { NextResponse } from 'next/server'
import { upsertUserPreferences } from '@/lib/db/queries'
import { getServiceSupabase } from '@/lib/db/schema'

export async function POST(request: Request) {
    try {
        const prefs = await request.json()

        // Auth validation would happen via Supabase middleware in a real setup
        // For this demonstration, we'll verify the auth token from headers
        const authHeader = request.headers.get('Authorization')
        if (!authHeader) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }

        const token = authHeader.replace('Bearer ', '')
        const supabase = getServiceSupabase()
        const { data: { user }, error: authError } = await supabase.auth.getUser(token)

        if (authError || !user) {
            return NextResponse.json({ success: false, error: 'Invalid token' }, { status: 401 })
        }

        const updatedPrefs = await upsertUserPreferences(user.id, prefs)

        return NextResponse.json({ success: true, data: updatedPrefs })
    } catch (error: any) {
        console.error('Preferences update error:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to update preferences' },
            { status: 500 }
        )
    }
}
