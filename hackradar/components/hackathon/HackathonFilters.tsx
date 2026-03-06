"use client"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Tag, Calendar, Filter } from "lucide-react"

export default function HackathonFilters() {
    const themes = [
        "AI/ML", "Web3", "HealthTech", "FinTech", "Cybersecurity",
        "Open Innovation", "Climate Tech", "Social Impact"
    ]

    const types = ["In-Person", "Online", "Hybrid"]
    const difficulties = ["Beginner Friendly", "Intermediate", "Advanced", "Open to All"]

    return (
        <div className="glass rounded-xl p-6 h-fit sticky top-24 border-white/5 bg-navy/50">
            <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                <Filter className="w-5 h-5 text-teal" />
                <h2 className="font-display font-bold text-xl">Filters</h2>
            </div>

            <div className="space-y-6">
                {/* Search */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">Keyword Search</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Search hackathons..."
                            className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-teal"
                        />
                    </div>
                </div>

                {/* Region / Location */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-purple" /> Region
                        </label>
                    </div>

                    <select className="flex h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-teal disabled:cursor-not-allowed disabled:opacity-50">
                        <option className="bg-charcoal">All Countries</option>
                        <option className="bg-charcoal">United States</option>
                        <option className="bg-charcoal">India</option>
                        <option className="bg-charcoal">United Kingdom</option>
                    </select>

                    <select className="flex h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-teal mt-2">
                        <option className="bg-charcoal">All States/Provinces</option>
                    </select>

                    <div className="flex items-center space-x-2 mt-3 p-3 bg-white/5 rounded-lg border border-white/5">
                        <input type="checkbox" id="remote" className="rounded border-gray-600 bg-charcoal text-teal focus:ring-teal/30" defaultChecked />
                        <label htmlFor="remote" className="text-sm font-medium leading-none text-gray-300 cursor-pointer">
                            Also show remote / online
                        </label>
                    </div>
                </div>

                {/* Hackathon Type */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                        <Globe2 className="w-4 h-4 text-teal" /> Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {types.map(t => (
                            <Badge key={t} variant={t === "Online" ? "default" : "outline"} className={t === "Online" ? "bg-teal text-navy hover:bg-teal/80 cursor-pointer" : "border-white/10 text-gray-400 hover:text-white cursor-pointer"}>
                                {t}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Themes */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                        <Tag className="w-4 h-4 text-coral" /> Themes
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {themes.map(t => (
                            <Badge key={t} variant="outline" className="border-white/10 text-gray-400 hover:text-teal hover:border-teal/50 cursor-pointer transition-colors">
                                {t}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Date Timeline */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-400" /> Timeline
                    </label>
                    <select className="flex h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-teal">
                        <option className="bg-charcoal">Upcoming (Any time)</option>
                        <option className="bg-charcoal">This Week</option>
                        <option className="bg-charcoal">This Month</option>
                        <option className="bg-charcoal">Next Month</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

// Ensure Globe2 icon is available in this file (was missing import)
import { Globe2 } from "lucide-react"
