import { NextResponse } from 'next/server'
import { runScrapersAndSync } from '@/lib/scrapers'

// API Route that GitHub Actions / Vercel Cron hits
export async function GET(request: Request) {
    try {
        // 1. Verify Authorization (so no one else can trigger our scrapers and use up database limits)
        const authHeader = request.headers.get('Authorization')
        const cronSecret = process.env.CRON_SECRET

        if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
            return NextResponse.json({ success: false, error: 'Unauthorized payload' }, { status: 401 })
        }

        // 2. Run the sync
        const result = await runScrapersAndSync()

        return NextResponse.json({
            success: true,
            message: `Scraping completed. Added ${result.newCount} new hackathons.`,
            newCount: result.newCount
        })

    } catch (error: any) {
        console.error('Cron scrape error:', error)
        return NextResponse.json(
            { success: false, error: 'Scraping pipeline failed' },
            { status: 500 }
        )
    }
}
