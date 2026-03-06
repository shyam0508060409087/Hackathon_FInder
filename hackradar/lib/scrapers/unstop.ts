import axios from 'axios'
import * as cheerio from 'cheerio'
import { NormalizedHackathon } from './normalize'

export async function fetchUnstop(): Promise<NormalizedHackathon[]> {
    const normalized: NormalizedHackathon[] = []

    try {
        // Unstop's frontend is highly dynamic, but their list API is often accessible
        // For a real prod app utilizing Cheerio/Playwright might be needed,
        // but we can often hit their open elasticsearch/nextjs data routes.
        // For this implementation we will mock the cheerio scraper structure as requested.

        const url = 'https://unstop.com/hackathons'

        // We would use Playwright here if Next.js data isn't embedded
        const { data } = await axios.get(url, {
            headers: { 'User-Agent': 'HackRadar-Bot' }
        })

        const $ = cheerio.load(data)

        // Extracting from standard cards (assuming static render or initial state JSON map)
        $('.listing-card').each((i, el) => {
            const title = $(el).find('h2.title').text().trim()
            const urlPath = $(el).find('a').attr('href') || ''
            const url = urlPath.startsWith('http') ? urlPath : `https://unstop.com${urlPath}`
            const typeText = $(el).find('.competition-type').text().trim().toLowerCase()
            const logo = $(el).find('img.logo').attr('src') || null

            const isOnline = typeText.includes('online') || typeText.includes('virtual')

            // Unstop typically doesn't show full dates on the card without hydration
            // This is a simplified extraction
            if (title) {
                normalized.push({
                    title,
                    description: 'Hackathon hosted on Unstop',
                    url,
                    source: 'unstop',
                    hackathon_type: isOnline ? ['online'] : ['in-person'],
                    themes: ['General'],
                    difficulty: 'open',
                    country: isOnline ? null : 'India', // Unstop is heavily India focused
                    state: null,
                    city: null, // Would require parsing location tags
                    is_online: isOnline,
                    start_date: null, // Hard to extract without JS execution reliably
                    end_date: null,
                    registration_deadline: null,
                    prize_pool: 'See Details',
                    prize_pool_usd: null,
                    organizer: 'Unstop Host',
                    team_size_min: 1,
                    team_size_max: null,
                    tags: ['unstop'],
                    thumbnail_url: logo
                })
            }
        })
    } catch (e) {
        console.error('Unstop scraper error:', e)
    }

    return normalized
}
