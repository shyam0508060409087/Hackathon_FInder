"use client"

import HackathonCard from "@/components/hackathon/HackathonCard"
import { MOCK_HACKATHONS } from "@/lib/types/hackathon"
import { motion } from "framer-motion"
import { BookmarkHeart, Zap, Calendar, History } from "lucide-react"

export default function DashboardPage() {
    const savedHackathons = MOCK_HACKATHONS.slice(0, 2)
    const recommendedHackathons = MOCK_HACKATHONS.slice(2, 4)

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-10">
                <h1 className="font-display text-4xl font-bold mb-2">My Dashboard</h1>
                <p className="text-gray-400">Track your saved hackathons and view personalized recommendations.</p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div className="glass rounded-xl p-5 border border-white/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-teal/20 text-teal flex items-center justify-center">
                        <BookmarkHeart className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold">2</p>
                        <p className="text-sm text-gray-400">Saved</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-5 border border-white/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-purple/20 text-purple flex items-center justify-center">
                        <Zap className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold">14</p>
                        <p className="text-sm text-gray-400">Recommended</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-5 border border-white/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-coral/20 text-coral flex items-center justify-center">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold">1</p>
                        <p className="text-sm text-gray-400">Upcoming</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-5 border border-white/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                        <History className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold">5</p>
                        <p className="text-sm text-gray-400">Past Participations</p>
                    </div>
                </div>
            </div>

            {/* Saved Hackathons */}
            <div className="mb-12">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-2xl font-bold flex items-center gap-2">
                        <BookmarkHeart className="w-6 h-6 text-teal" /> Saved Hackathons
                    </h2>
                </div>

                {savedHackathons.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {savedHackathons.map((hackathon, idx) => (
                            <motion.div
                                key={hackathon.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: idx * 0.1 }}
                                className="col-span-1 h-full"
                            >
                                <HackathonCard hackathon={hackathon} isSaved={true} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="glass rounded-xl p-10 text-center border-dashed border-white/20">
                        <BookmarkHeart className="w-10 h-10 text-gray-500 mx-auto mb-3" />
                        <h3 className="text-lg font-medium mb-2">No saved hackathons</h3>
                        <p className="text-gray-400 max-w-sm mx-auto">
                            You haven't saved any hackathons yet. Head over to the Discover page to find some!
                        </p>
                    </div>
                )}
            </div>

            {/* Recommendations based on preferences */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-2xl font-bold flex items-center gap-2">
                        <Zap className="w-6 h-6 text-purple" /> Recommended For You
                    </h2>
                    <span className="text-sm text-purple font-medium glass px-3 py-1 rounded-full border border-purple/30 bg-purple/10">
                        Based on your AI/ML and Web3 preferences
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {recommendedHackathons.map((hackathon, idx) => (
                        <motion.div
                            key={hackathon.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.2 + idx * 0.1 }}
                            className="col-span-1 h-full"
                        >
                            <HackathonCard hackathon={hackathon} isSaved={false} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
