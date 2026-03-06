import { Html, Head, Preview, Body, Container, Section, Text, Heading, Link, Img, Hr } from '@react-email/components'
import { Hackathon } from '@/lib/types/hackathon'

interface EmailProps {
    userName: string
    hackathons: Hackathon[]
}

const main = {
    backgroundColor: '#0D0F1A',
    fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
}

const container = {
    backgroundColor: '#12142A',
    margin: '0 auto',
    padding: '20px 0 48px',
    marginBottom: '64px',
    borderRadius: '12px',
}

const heading = {
    color: '#ffffff',
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    padding: '0 40px',
    marginBottom: '20px'
}

const paragraph = {
    color: '#9ca3af',
    fontSize: '16px',
    lineHeight: '26px',
    padding: '0 40px',
}

const hr = {
    borderColor: '#2a2e45',
    margin: '20px 0',
}

export default function NewHackathonEmail({ userName = "Hacker", hackathons = [] }: EmailProps) {
    const previewText = `${hackathons.length} new hackathons match your vibes!`

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Section style={{ padding: '0 40px', marginBottom: '20px' }}>
                        <Text style={{ ...heading, color: '#00F5D4', margin: '0', textAlign: 'left' }}>
                            HackRadar
                        </Text>
                    </Section>

                    <Heading style={heading}>
                        {hackathons.length} New Hackathons Found! 🚀
                    </Heading>

                    <Text style={paragraph}>
                        Hey {userName}, we just found some new hackathons that perfectly match your preferences. Check them out before registration closes:
                    </Text>

                    {hackathons.map((h, i) => (
                        <Section key={h.id || i} style={{ padding: '20px 40px', backgroundColor: '#1e213a', margin: '20px 40px', borderRadius: '8px' }}>
                            <Heading as="h3" style={{ color: '#ffffff', fontSize: '18px', margin: '0 0 10px 0' }}>
                                {h.title}
                            </Heading>

                            <Text style={{ color: '#9ca3af', fontSize: '14px', margin: '0 0 10px 0' }}>
                                📍 {h.is_online ? 'Online' : `${h.city}, ${h.country}`} | 🏆 {h.prize_pool || 'See Info'}
                            </Text>

                            <Link
                                href={`https://hackradar.vercel.app/hackathon/${h.id}`}
                                style={{
                                    backgroundColor: '#00F5D4',
                                    color: '#0D0F1A',
                                    padding: '12px 20px',
                                    borderRadius: '6px',
                                    fontWeight: 'bold',
                                    textDecoration: 'none',
                                    display: 'inline-block',
                                    marginTop: '10px'
                                }}
                            >
                                View Details
                            </Link>
                        </Section>
                    ))}

                    <Hr style={hr} />

                    <Text style={{ ...paragraph, fontSize: '12px', textAlign: 'center' }}>
                        You're receiving this because you subscribed to HackRadar alerts. <br />
                        <Link href="https://hackradar.vercel.app/profile" style={{ color: '#8B5CF6' }}>Manage Preferences</Link>
                    </Text>
                </Container>
            </Body>
        </Html>
    )
}
