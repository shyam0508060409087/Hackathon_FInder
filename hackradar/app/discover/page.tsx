"use client"

import HackathonFilters from "@/components/hackathon/HackathonFilters"
import HackathonCard from "@/components/hackathon/HackathonCard"
import { MOCK_HACKATHONS } from "@/lib/types/hackathon"
import { motion } from "framer-motion"

export default function DiscoverPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="font-display text-4xl font-bold mb-2">Discover Hackathons</h1>
                <p className="text-gray-400">Showing {MOCK_HACKATHONS.length} hackathons matching your criteria.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters - Desktop (Hide on mobile, show via sheet) */}
                <div className="hidden lg:block w-full lg:w-80 shrink-0">
                    <HackathonFilters />
                </div>

                {/* Hackathon Grid */}
                <div className="flex-1">
                    {/* Top Control Bar */}
                    <div className="flex justify-between items-center mb-6 glass p-3 rounded-lg border-white/5">
                        <div className="lg:hidden">
                            {/* Mobile Filter Trigger - Will use shadcn Sheet later */}
                            <button className="px-4 py-2 bg-white/10 rounded-md text-sm font-medium border border-white/10">
                                Filters
                            </button>
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                            <span className="text-sm text-gray-400">Sort by:</span>
                            <select className="bg-charcoal border border-white/10 text-white rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal">
                                <option>Most Recent</option>
                                <option>Highest Prize</option>
                                <option>Deadline Approaching</option>
                            </select>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {MOCK_HACKATHONS.map((hackathon, index) => (
                            <motion.div
                                key={hackathon.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="h-full"
                            >
                                <HackathonCard
                                    hackathon={hackathon}
                                    isSaved={index === 1} // just to show one saved state
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Empty State / Loading more - Mocked */}
                    {MOCK_HACKATHONS.length === 0 && (
                        <div className="text-center py-20 glass rounded-xl border-dashed border-white/20">
                            <h3 className="text-xl font-medium mb-2">No hackathons found</h3>
                            <p className="text-gray-400">Try adjusting your filters to find more events.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
