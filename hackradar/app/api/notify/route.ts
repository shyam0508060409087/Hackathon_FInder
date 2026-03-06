import { NextResponse } from 'next/server'
import { supabase, getServiceSupabase } from '@/lib/db/schema'
import { sendHackathonAlert } from '@/lib/notifications/email'

export async function POST(request: Request) {
    try {
        // 1. Verify cron secret to prevent unauthorized dispatch
        const authHeader = request.headers.get('Authorization')
        const cronSecret = process.env.CRON_SECRET

        if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
            return NextResponse.json({ success: false, error: 'Unauthorized payload' }, { status: 401 })
        }

        const { hackathonIds } = await request.json()

        if (!hackathonIds || hackathonIds.length === 0) {
            return NextResponse.json({ success: true, message: 'No new hackathons to notify about.' })
        }

        const serviceClient = getServiceSupabase()

        // 2. Fetch the newly added hackathons
        const { data: newHackathons, error: hError } = await serviceClient
            .from('hackathons')
            .select('*')
            .in('id', hackathonIds)

        if (hError || !newHackathons) throw hError

        // 3. Fetch all subscribed users and their preferences
        const { data: users, error: uError } = await serviceClient
            .from('user_preferences')
            .select('*, users(email, full_name, is_subscribed)')

        if (uError || !users) throw uError

        let emailsSent = 0

        // 4. Match hackathons to user preferences
        for (const pref of users) {
            if (!pref.users?.is_subscribed || !pref.notify_email) continue

            const matches = newHackathons.filter(h => {
                // Location Match (or is online & user wants online)
                const isLocationMatch = h.is_online ? pref.include_online : (h.country === pref.country)

                // Theme Match (if user has specific themes, must overlap)
                const hasMatchingTheme = !pref.themes || pref.themes.length === 0 ||
                    (h.themes && h.themes.some(t => pref.themes!.includes(t)))

                return isLocationMatch && hasMatchingTheme
            })

            if (matches.length > 0) {
                // 5. Send dispatch
                const userName = pref.users.full_name?.split(' ')[0] || 'Hacker'
                await sendHackathonAlert(pref.users.email, userName, matches)
                emailsSent++

                // 6. Log notification (Optional but good for tracking limits)
                matches.forEach(m => {
                    serviceClient.from('notifications_log').insert({
                        user_id: pref.user_id,
                        hackathon_id: m.id,
                        channel: 'email',
                        status: 'sent'
                    }).then() // fire and forget
                })
            }
        }

        return NextResponse.json({
            success: true,
            message: `Notifications dispatched to ${emailsSent} users.`
        })

    } catch (error: any) {
        console.error('Notification dispatch error:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to dispatch notifications' },
            { status: 500 }
        )
    }
}
