import { Resend } from 'resend'
import NewHackathonEmail from '../../emails/NewHackathonEmail'
import { Hackathon } from '../types/hackathon'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendHackathonAlert(
    userEmail: string,
    userName: string,
    hackathons: Hackathon[]
) {
    if (!process.env.RESEND_API_KEY) {
        console.warn('RESEND_API_KEY is missing. Skipping email dispatch.')
        return { success: false, error: 'API key missing' }
    }

    try {
        const { data, error } = await resend.emails.send({
            from: 'HackRadar <alerts@hackradar.app>', // Change to verified domain in production
            to: userEmail,
            subject: `🚀 ${hackathons.length} new hackathon${hackathons.length > 1 ? 's' : ''} match your vibe!`,
            react: NewHackathonEmail({ userName, hackathons })
        })

        if (error) {
            console.error('Resend API error:', error)
            return { success: false, error }
        }

        return { success: true, data }
    } catch (error) {
        console.error('Email dispatch failed:', error)
        return { success: false, error }
    }
}
