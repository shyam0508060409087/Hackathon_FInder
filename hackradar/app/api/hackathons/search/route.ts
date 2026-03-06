import { NextResponse } from 'next/server'
import { getHackathons } from '@/lib/db/queries'

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)

        // Parse filters
        const search = searchParams.get('q') || undefined
        const country = searchParams.get('country') || undefined
        const is_online = searchParams.get('online') === 'true'
        const themes = searchParams.getAll('theme')
        const types = searchParams.getAll('type')

        const hackathons = await getHackathons({
            search,
            country,
            is_online,
            themes: themes.length > 0 ? themes : undefined,
            types: types.length > 0 ? types : undefined
        })

        return NextResponse.json({ success: true, data: hackathons })
    } catch (error: any) {
        console.error('Search error:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to fetch hackathons' },
            { status: 500 }
        )
    }
}
