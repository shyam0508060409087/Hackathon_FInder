import { NormalizedHackathon } from './normalize'

export async function fetchDevpost(): Promise<NormalizedHackathon[]> {
    const normalized: NormalizedHackathon[] = []
    let page = 1
    let hasMore = true
    const maxPages = 5 // Prevent infinite loops during tests

    try {
        while (hasMore && page <= maxPages) {
            const res = await fetch(`https://devpost.com/api/hackathons?page=${page}&per_page=50&status=upcoming`, {
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'HackRadar-Bot'
                }
            })

            if (!res.ok) break
            const data = await res.json()

            if (!data.hackathons || data.hackathons.length === 0) {
                hasMore = false
                break
            }

            for (const h of data.hackathons) {
                normalized.push({
                    title: h.title,
                    description: h.description || h.snippet,
                    url: h.url,
                    source: 'devpost',
                    hackathon_type: h.is_online ? ['online'] : ['in-person'],
                    themes: h.themes?.map((t: any) => t.name) || [],
                    difficulty: 'open',
                    country: h.location?.split(',').pop()?.trim() || null,
                    state: null,
                    city: h.location?.split(',')[0]?.trim() || null,
                    is_online: h.is_online,
                    start_date: h.start_date || null,
                    end_date: h.end_date || null,
                    registration_deadline: null,
                    prize_pool: h.prize_amount ? `$${h.prize_amount.toLocaleString()}` : 'TBA',
                    prize_pool_usd: h.prize_amount || null,
                    organizer: h.organization?.name || null,
                    team_size_min: 1,
                    team_size_max: null,
                    tags: [],
                    thumbnail_url: h.thumbnail_url || h.image_url || null
                })
            }

            if (!data.meta?.next_page) hasMore = false
            page++
        }
    } catch (e) {
        console.error('Devpost scraper error:', e)
    }

    return normalized
}
