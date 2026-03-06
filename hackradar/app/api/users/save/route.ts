import { NextResponse } from 'next/server'
import { toggleSavedHackathon } from '@/lib/db/queries'
import { getServiceSupabase } from '@/lib/db/schema'

export async function POST(request: Request) {
    try {
        const { hackathonId } = await request.json()

        // Auth validation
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

        const isSaved = await toggleSavedHackathon(user.id, hackathonId)

        return NextResponse.json({ success: true, saved: isSaved })
    } catch (error: any) {
        console.error('Toggle saved hackathon error:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to toggle saved status' },
            { status: 500 }
        )
    }
}
