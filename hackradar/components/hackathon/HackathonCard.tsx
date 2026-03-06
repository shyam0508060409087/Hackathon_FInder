import { Hackathon } from "@/lib/types/hackathon"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Globe2, MapPin, Users, Trophy, Bookmark } from "lucide-react"
import Link from "next/link"
import { format, differenceInDays } from "date-fns"

interface HackathonCardProps {
    hackathon: Hackathon
    onSave?: (id: string) => void
    isSaved?: boolean
}

export default function HackathonCard({ hackathon, onSave, isSaved = false }: HackathonCardProps) {
    const isOnline = hackathon.is_online || hackathon.hackathon_type.includes('online')
    const locationText = isOnline
        ? "Online / Global"
        : [hackathon.city, hackathon.country].filter(Boolean).join(", ") || "TBA"

    // Calculate days until deadline
    const daysToDeadline = hackathon.registration_deadline
        ? differenceInDays(new Date(hackathon.registration_deadline), new Date())
        : null

    const isUrgent = daysToDeadline !== null && daysToDeadline > 0 && daysToDeadline <= 7
    const isExpired = daysToDeadline !== null && daysToDeadline < 0

    return (
        <div className="glass rounded-xl overflow-hidden hover:border-teal/30 hover:shadow-[0_0_20px_rgba(0,245,212,0.1)] transition-all duration-300 flex flex-col h-full bg-charcoal">
            {/* Card Header / Image */}
            <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-navy to-purple/20">
                {hackathon.thumbnail_url ? (
                    <img
                        src={hackathon.thumbnail_url}
                        alt={hackathon.title}
                        className="w-full h-full object-cover opacity-80"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                        <Trophy className="w-16 h-16 text-teal" />
                    </div>
                )}

                {/* Badges Overlay */}
                <div className="absolute top-3 inset-x-3 flex justify-between items-start">
                    <div className="flex flex-col gap-2">
                        {hackathon.is_featured && (
                            <Badge className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black border-none font-bold">
                                Featured
                            </Badge>
                        )}

                        {daysToDeadline !== null && !isExpired && (
                            <Badge variant={isUrgent ? "destructive" : "secondary"} className={`font-semibold ${isUrgent ? 'animate-pulse' : 'bg-navy/80 backdrop-blur-md border-white/10'}`}>
                                {daysToDeadline === 0 ? "Ends Today!" : `${daysToDeadline} days left`}
                            </Badge>
                        )}
                        {isExpired && (
                            <Badge variant="outline" className="bg-black/50 backdrop-blur-md text-gray-400 border-gray-600">
                                Closed
                            </Badge>
                        )}
                    </div>

                    <button
                        onClick={(e) => {
                            e.preventDefault()
                            onSave?.(hackathon.id)
                        }}
                        className={`p-2 rounded-full glass hover:bg-white/10 transition-colors ${isSaved ? 'text-teal' : 'text-gray-300'}`}
                    >
                        <Bookmark className="w-5 h-5" fill={isSaved ? "currentColor" : "none"} />
                    </button>
                </div>
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-display font-bold text-xl line-clamp-2 leading-tight">
                        {hackathon.title}
                    </h3>
                </div>

                <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                    {hackathon.description || "Join this amazing hackathon!"}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm text-gray-300 mb-4">
                    <div className="flex items-center gap-2">
                        {isOnline ? <Globe2 className="w-4 h-4 text-teal" /> : <MapPin className="w-4 h-4 text-teal" />}
                        <span className="truncate">{locationText}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-coral" />
                        <span className="font-semibold text-coral truncate">{hackathon.prize_pool || "TBA"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4 text-purple" />
                        <span className="truncate">
                            {hackathon.start_date ? format(new Date(hackathon.start_date), "MMM d, yyyy") : "TBA"}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-400" />
                        <span>
                            {hackathon.team_size_min}-{hackathon.team_size_max} members
                        </span>
                    </div>
                </div>

                {/* Themes/Tags Chips */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5 mb-4">
                    {hackathon.themes.slice(0, 3).map((theme) => (
                        <Badge key={theme} variant="outline" className="border-white/10 bg-white/5 rounded-md font-normal text-xs">
                            {theme}
                        </Badge>
                    ))}
                    {hackathon.themes.length > 3 && (
                        <Badge variant="outline" className="border-white/10 bg-white/5 rounded-md font-normal text-xs text-gray-400">
                            +{hackathon.themes.length - 3}
                        </Badge>
                    )}
                </div>

                <Link
                    href={`/hackathon/${hackathon.id}`}
                    className="w-full py-2.5 bg-white/5 hover:bg-teal hover:text-navy border border-white/10 hover:border-teal transition-all text-center rounded-lg font-medium text-sm mt-auto"
                >
                    View Details →
                </Link>
            </div>
        </div>
    )
}
