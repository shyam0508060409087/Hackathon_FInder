export interface Hackathon {
    id: string
    title: string
    description?: string
    url: string
    source?: string
    hackathon_type: ('online' | 'in-person' | 'hybrid')[]
    themes: string[]
    difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'open'
    country?: string | null
    state?: string | null
    city?: string | null
    is_online: boolean
    start_date?: string | null
    end_date?: string | null
    registration_deadline?: string | null
    prize_pool?: string | null
    prize_pool_usd?: number | null
    organizer?: string | null
    team_size_min?: number | null
    team_size_max?: number | null
    tags?: string[]
    thumbnail_url?: string | null
    is_featured?: boolean
    created_at?: string
    updated_at?: string
}

// Temporary mock data for UI building
export const MOCK_HACKATHONS: Hackathon[] = [
    {
        id: "1",
        title: "Global AI Hackathon 2025",
        description: "Build the next generation of AI applications. Open to all.",
        url: "https://example.com/ai-hack",
        source: "devpost",
        hackathon_type: ["online"],
        themes: ["AI/ML", "Open Innovation"],
        difficulty: "open",
        is_online: true,
        start_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
        registration_deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        prize_pool: "$50,000",
        prize_pool_usd: 50000,
        organizer: "TechCorp",
        team_size_min: 1,
        team_size_max: 4,
        thumbnail_url: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
        is_featured: true
    },
    {
        id: "2",
        title: "Web3 Builders India",
        description: "A 48-hour in-person hackathon in Bangalore focused on decentralized apps.",
        url: "https://example.com/web3-india",
        source: "devfolio",
        hackathon_type: ["in-person"],
        themes: ["Web3", "FinTech"],
        difficulty: "intermediate",
        country: "India",
        state: "Karnataka",
        city: "Bangalore",
        is_online: false,
        start_date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 22 * 24 * 60 * 60 * 1000).toISOString(),
        registration_deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        prize_pool: "₹5,000,000",
        prize_pool_usd: 60000,
        organizer: "CryptoFoundation",
        team_size_min: 2,
        team_size_max: 5,
        thumbnail_url: "https://images.unsplash.com/photo-1639762681485-074b7f4ec651"
    },
    {
        id: "3",
        title: "Localhost Winter Hack",
        description: "Beginner friendly virtual hackathon for high school and university students.",
        url: "https://example.com/localhost",
        source: "mlh",
        hackathon_type: ["online"],
        themes: ["Social Impact", "EdTech"],
        difficulty: "beginner",
        is_online: true,
        start_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
        registration_deadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // Past deadline
        prize_pool: "Swag & Gadgets",
        prize_pool_usd: 1000,
        organizer: "Major League Hacking",
        team_size_min: 1,
        team_size_max: 4
    },
    {
        id: "4",
        title: "Hack The Climate",
        description: "Build hardware or software solutions to combat global warming.",
        url: "https://example.com/climate",
        source: "unstop",
        hackathon_type: ["hybrid"],
        themes: ["Climate Tech", "IoT/Hardware"],
        difficulty: "open",
        country: "United States",
        state: "California",
        city: "San Francisco",
        is_online: true,
        start_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000).toISOString(),
        registration_deadline: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
        prize_pool: "$25,000",
        prize_pool_usd: 25000,
        organizer: "EarthOrg",
        team_size_min: 2,
        team_size_max: 6
    }
]
