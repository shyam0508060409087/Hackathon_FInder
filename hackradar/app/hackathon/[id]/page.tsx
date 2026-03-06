"use client"

import { MOCK_HACKATHONS } from "@/lib/types/hackathon"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Globe2, MapPin, Users, Trophy, ExternalLink, Share2, BookmarkPlus, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { use } from "react"

export default function HackathonDetailPage({ params }: { params: Promise<{ id: string }> }) {
    // In Next.js 15+, params is a promise
    const resolvedParams = use(params)
    const hackathon = MOCK_HACKATHONS.find(h => h.id === resolvedParams.id)

    if (!hackathon) {
        notFound()
    }

    const isOnline = hackathon.is_online || hackathon.hackathon_type.includes('online')
    const locationText = isOnline
        ? "Online / Global"
        : [hackathon.city, hackathon.country].filter(Boolean).join(", ") || "TBA"

    return (
        <div className="min-h-screen pb-20">
            {/* Hero Banner */}
            <div className="relative h-64 md:h-80 lg:h-96 w-full bg-gradient-to-br from-navy to-purple/30 overflow-hidden">
                {hackathon.thumbnail_url && (
                    <img
                        src={hackathon.thumbnail_url}
                        alt={hackathon.title}
                        className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent"></div>

                <div className="absolute top-6 left-6 z-10">
                    <Link href="/discover" className="flex items-center gap-2 text-gray-300 hover:text-white glass px-4 py-2 rounded-full border border-white/10 transition-colors bg-black/40 backdrop-blur-md">
                        <ArrowLeft className="w-4 h-4" />
                        <span className="text-sm font-medium">Back to Discover</span>
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-32 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header Card */}
                        <div className="glass rounded-2xl p-6 md:p-8 border border-white/10 bg-charcoal/80 backdrop-blur-xl">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {hackathon.is_featured && (
                                    <Badge className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black border-none font-bold">
                                        Featured
                                    </Badge>
                                )}
                                <Badge variant={isOnline ? "default" : "outline"} className={isOnline ? "bg-teal text-navy" : "border-white/20"}>
                                    {isOnline ? "Online" : "In-Person"}
                                </Badge>
                                {hackathon.source && (
                                    <Badge variant="outline" className="border-white/10 bg-white/5 uppercase text-xs">
                                        Via {hackathon.source}
                                    </Badge>
                                )}
                            </div>

                            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                                {hackathon.title}
                            </h1>

                            <p className="text-xl text-gray-400 mb-6">
                                Organized by <span className="text-white font-medium">{hackathon.organizer || "Independent"}</span>
                            </p>

                            {/* Action Buttons - Mobile */}
                            <div className="flex flex-col sm:flex-row gap-3 lg:hidden pt-4 border-t border-white/5">
                                <a
                                    href={hackathon.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-teal text-navy font-bold rounded-lg hover:bg-teal/90 transition-all shadow-[0_0_15px_rgba(0,245,212,0.2)]"
                                >
                                    <span>Register Now</span>
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                                <button className="flex items-center justify-center gap-2 w-full py-3 glass text-white font-medium rounded-lg border border-white/10 hover:bg-white/10 transition-all">
                                    <BookmarkPlus className="w-4 h-4" />
                                    <span>Save</span>
                                </button>
                            </div>
                        </div>

                        {/* Description Card */}
                        <div className="glass rounded-2xl p-6 md:p-8 border border-white/10">
                            <h2 className="font-display font-bold text-2xl mb-4">About this Hackathon</h2>
                            <div className="prose prose-invert max-w-none text-gray-300">
                                <p className="text-lg leading-relaxed whitespace-pre-wrap">
                                    {hackathon.description || "No description provided for this hackathon. Please visit the official website for full details, rules, and schedules."}
                                </p>
                                <div className="mt-8 border-t border-white/5 pt-6 flex flex-wrap gap-2">
                                    <span className="text-sm font-medium text-gray-400 mr-2 py-1">Themes:</span>
                                    {hackathon.themes.map(theme => (
                                        <Badge key={theme} variant="outline" className="border-white/10 bg-white/5 text-gray-300">
                                            {theme}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-6">
                        {/* Quick Actions - Desktop Only */}
                        <div className="hidden lg:block glass rounded-2xl p-6 border border-white/10 sticky top-24">
                            <a
                                href={hackathon.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-4 bg-teal text-navy font-bold text-lg rounded-xl hover:bg-teal/90 transition-all shadow-[0_0_20px_rgba(0,245,212,0.3)] hover:shadow-[0_0_30px_rgba(0,245,212,0.5)] transform hover:-translate-y-1 mb-4"
                            >
                                <span>Register Now</span>
                                <ExternalLink className="w-5 h-5" />
                            </a>

                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 w-full py-3 glass bg-white/5 text-white font-medium rounded-lg border border-white/10 hover:bg-white/10 transition-all">
                                    <BookmarkPlus className="w-4 h-4" />
                                    <span>Save</span>
                                </button>
                                <button className="flex items-center justify-center gap-2 w-full py-3 glass bg-white/5 text-white font-medium rounded-lg border border-white/10 hover:bg-white/10 transition-all">
                                    <Share2 className="w-4 h-4" />
                                    <span>Share</span>
                                </button>
                            </div>
                        </div>

                        {/* Key Info Card */}
                        <div className="glass rounded-2xl p-6 border border-white/10">
                            <h3 className="font-display font-bold text-xl mb-4 text-white/90">Key Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-purple/20 flex items-center justify-center shrink-0">
                                        <Trophy className="w-5 h-5 text-purple" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium mb-1">Prize Pool</p>
                                        <p className="font-bold text-lg text-white">{hackathon.prize_pool || "TBA"}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-teal/20 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-teal" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium mb-1">Location</p>
                                        <p className="font-medium text-white">{locationText}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                                        <CalendarDays className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="w-full">
                                        <p className="text-sm text-gray-400 font-medium mb-1">Timeline</p>
                                        <div className="space-y-2 mt-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-400">Registration Ends</span>
                                                <span className="font-medium">
                                                    {hackathon.registration_deadline ? format(new Date(hackathon.registration_deadline), "MMM d, yyyy") : "TBA"}
                                                </span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-400">Hacking Starts</span>
                                                <span className="font-medium">
                                                    {hackathon.start_date ? format(new Date(hackathon.start_date), "MMM d, yyyy") : "TBA"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-coral/20 flex items-center justify-center shrink-0">
                                        <Users className="w-5 h-5 text-coral" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium mb-1">Team Size</p>
                                        <p className="font-medium text-white">
                                            {hackathon.team_size_min}-{hackathon.team_size_max} Members
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
