export interface NormalizedHackathon {
    title: string
    description: string | null
    url: string
    source: string
    hackathon_type: string[]
    themes: string[]
    difficulty: string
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
    tags: string[]
    thumbnail_url: string | null
}
