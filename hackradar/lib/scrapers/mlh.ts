import axios from 'axios'
import * as cheerio from 'cheerio'
import { NormalizedHackathon } from './normalize'

export async function fetchMLH(): Promise<NormalizedHackathon[]> {
    const normalized: NormalizedHackathon[] = []

    try {
        // Current season might change, could be dynamic in a real app
        const currentYear = new Date().getFullYear()
        const url = `https://mlh.io/seasons/${currentYear}/events`

        const { data } = await axios.get(url, {
            headers: { 'User-Agent': 'HackRadar-Bot' }
        })

        const $ = cheerio.load(data)

        // Each event is a card
        $('.event-wrapper > .event').each((i, el) => {
            const title = $(el).find('h3.event-name').text().trim()
            const url = $(el).find('a.event-link').attr('href') || ''
            const dateStr = $(el).find('.event-date').text().trim()
            const location = $(el).find('.event-location').text().trim()
            const logo = $(el).find('.event-logo img').attr('src') || null

            const isOnline = location.toLowerCase().includes('online') ||
                location.toLowerCase().includes('digital') ||
                location.toLowerCase().includes('remote')

            // MLH dates are often ranges e.g. "Oct 4th - 6th"
            // We'll approximate for now, real prod would use a date parser
            let startDate = null
            if (dateStr) {
                // Very basic parsing for demo
                startDate = new Date().toISOString() // placeholder
            }

            let state = null
            let country = null
            let city = null

            if (!isOnline && location) {
                const parts = location.split(',')
                if (parts.length >= 2) {
                    city = parts[0].trim()
                    state = parts[1].trim()
                    country = parts.length > 2 ? parts[2].trim() : 'United States' // MLH is US-heavy
                }
            }

            // Ignore MLH Local Hack Days and other non-standard events if we want

            normalized.push({
                title,
                description: `MLH Hackathon in ${location}`,
                url,
                source: 'mlh',
                hackathon_type: isOnline ? ['online'] : ['in-person'],
                themes: ['General', 'MLH'], // MLH doesn't explicitly list themes on the main page
                difficulty: 'beginner', // MLH is very beginner friendly
                country,
                state,
                city,
                is_online: isOnline,
                start_date: startDate,
                end_date: null,
                registration_deadline: null,
                prize_pool: 'TBA', // MLH doesn't show prizes on the main list
                prize_pool_usd: null,
                organizer: 'Major League Hacking',
                team_size_min: 1,
                team_size_max: 4,
                tags: ['mlh'],
                thumbnail_url: logo
            })
        })
    } catch (e) {
        console.error('MLH scraper error:', e)
    }

    return normalized
}
