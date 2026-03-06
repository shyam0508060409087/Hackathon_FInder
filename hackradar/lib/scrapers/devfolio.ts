import axios from 'axios'
import { NormalizedHackathon } from './normalize'

export async function fetchDevfolio(): Promise<NormalizedHackathon[]> {
    const normalized: NormalizedHackathon[] = []

    try {
        const res = await axios.post('https://api.devfolio.co/api/search/hackathons', {
            type: "application",
            page: 1,
            size: 50,
            sort: "relevance"
        }, {
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'HackRadar-Bot'
            }
        })

        const hits = res.data?.hits?.hits || []

        hits.forEach((hit: any) => {
            const h = hit._source
            if (!h) return

            const isOnline = h.hackathon_setting === 'online'

            normalized.push({
                title: h.name,
                description: h.desc || h.tagline,
                url: `https://${h.slug}.devfolio.co`,
                source: 'devfolio',
                hackathon_type: isOnline ? ['online'] : ['in-person'],
                themes: h.themes || ['General'],
                difficulty: 'open',
                country: h.location?.country || null,
                state: h.location?.state || null,
                city: h.location?.city || null,
                is_online: isOnline,
                start_date: h.starts_at || null,
                end_date: h.ends_at || null,
                registration_deadline: null,
                prize_pool: h.prizes ? 'Multiple Prizes' : 'TBA',
                prize_pool_usd: null,
                organizer: h.organizer?.name || 'Devfolio',
                team_size_min: h.team_size_min || 1,
                team_size_max: h.team_size_max || null,
                tags: h.tags || [],
                thumbnail_url: h.banner || h.logo || null
            })
        })
    } catch (e) {
        console.error('Devfolio scraper error:', e)
    }

    return normalized
}
