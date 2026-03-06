import { fetchDevpost } from './devpost'
import { fetchDevfolio } from './devfolio'
import { fetchMLH } from './mlh'
import { insertHackathons, getExistingUrls } from '../db/queries'
import stringSimilarity from 'string-similarity-js'

export async function runScrapersAndSync() {
    console.log('🚀 Starting HackRadar scraper pipeline...')

    // 1. Fetch data from all active scrapers in parallel
    const results = await Promise.allSettled([
        fetchDevpost(),
        fetchDevfolio(),
        fetchMLH(),
        // Unstop, HackerEarth, Meetup would go here
    ])

    // 2. Flatten successful results
    let allHackathons = results
        .filter((r): r is PromiseFulfilledResult<any[]> => r.status === 'fulfilled')
        .flatMap(r => r.value)

    console.log(`📥 Fetched ${allHackathons.length} hackathons across all sources`)

    if (allHackathons.length === 0) return { success: true, newCount: 0 }

    // 3. Simple Deduplication (By Exact URL)
    const existingUrls = await getExistingUrls()
    const newHackathons = allHackathons.filter(h => !existingUrls.has(h.url))

    // Advanced Deduplication (Fuzzy Name Matching for cross-platform duplicates)
    // e.g., Same hackathon posted on Devfolio and Devpost
    const uniqueNewHackathons = []

    for (const h of newHackathons) {
        let isDuplicate = false

        // Check against what we are about to insert
        for (const u of uniqueNewHackathons) {
            if (stringSimilarity(h.title.toLowerCase(), u.title.toLowerCase()) > 0.85) {
                // It's likely a duplicate
                isDuplicate = true
                break
            }
        }

        if (!isDuplicate) {
            uniqueNewHackathons.push(h)
        }
    }

    console.log(`🔍 Found ${uniqueNewHackathons.length} completely new hackathons`)

    // 4. Insert into database
    if (uniqueNewHackathons.length > 0) {
        await insertHackathons(uniqueNewHackathons)

        // 5. Trigger notifications (stubbed for now, will implement Resend logic later)
        // await dispatchNotificationsToUsers(uniqueNewHackathons)
        console.log('✅ Insertion complete')
    }

    return { success: true, newCount: uniqueNewHackathons.length }
}
