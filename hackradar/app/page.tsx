"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Bell, Code, Globe2, Trophy, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-[-1] overflow-hidden">
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-teal/20 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{
              x: [0, -40, 0],
              y: [0, 50, 0],
              rotate: [0, -15, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-purple/20 rounded-full blur-[120px]"
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm md:text-base mb-8 text-teal font-medium"
          >
            <Zap className="w-4 h-4" />
            <span>Discover hackathons globally • 100% Free</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight mb-6"
          >
            Find Your Next <br className="hidden md:block" />
            <span className="text-gradient">Hackathon. Anywhere.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            HackRadar auto-discovers hackathons across the globe and alerts you the moment one matches your vibe. No more endless scrolling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/discover"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-teal text-navy font-bold rounded-lg hover:bg-teal/90 transition-all shadow-[0_0_20px_rgba(0,245,212,0.3)] hover:shadow-[0_0_30px_rgba(0,245,212,0.5)] transform hover:-translate-y-1"
            >
              <span>Discover Hackathons</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/profile"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 glass text-white font-medium rounded-lg hover:bg-white/10 transition-all"
            >
              <Bell className="w-5 h-5" />
              <span>Get Notified (Free)</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/5 glass relative overflow-hidden">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center p-4">
              <span className="font-display text-4xl md:text-5xl font-bold text-teal mb-2">5,000+</span>
              <span className="text-sm md:text-base text-gray-400 font-medium">Hackathons Tracked</span>
            </div>
            <div className="flex flex-col items-center p-4">
              <span className="font-display text-4xl md:text-5xl font-bold text-purple mb-2">120+</span>
              <span className="text-sm md:text-base text-gray-400 font-medium">Countries Covered</span>
            </div>
            <div className="flex flex-col items-center p-4">
              <span className="font-display text-4xl md:text-5xl font-bold text-coral mb-2">$10M+</span>
              <span className="text-sm md:text-base text-gray-400 font-medium">In Prizes Discovered</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">How HackRadar Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Three simple steps to never miss a hackathon again.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal/10 rounded-bl-[100px] -z-10 group-hover:bg-teal/20 transition-colors"></div>
              <div className="w-14 h-14 bg-teal/20 rounded-xl flex items-center justify-center mb-6">
                <Globe2 className="w-7 h-7 text-teal" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. We Scrape the Web</h3>
              <p className="text-gray-400 leading-relaxed">
                Our bots continuously monitor Devpost, MLH, Devfolio, Unstop, and more to find every new hackathon posted globally.
              </p>
            </div>

            <div className="glass p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple/10 rounded-bl-[100px] -z-10 group-hover:bg-purple/20 transition-colors"></div>
              <div className="w-14 h-14 bg-purple/20 rounded-xl flex items-center justify-center mb-6">
                <Code className="w-7 h-7 text-purple" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Set Your Preferences</h3>
              <p className="text-gray-400 leading-relaxed">
                Tell us your location, favorite themes (AI, Web3, Hardware), and skill level. We do the heavy lifting of filtering them.
              </p>
            </div>

            <div className="glass p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-coral/10 rounded-bl-[100px] -z-10 group-hover:bg-coral/20 transition-colors"></div>
              <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center mb-6">
                <Trophy className="w-7 h-7 text-coral" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Get Alerted Fast</h3>
              <p className="text-gray-400 leading-relaxed">
                Receive instant email or push notifications the moment a hackathon matching your exact vibe is announced.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/80 z-[-1]"></div>
        <div className="container mx-auto px-4 text-center">
          <div className="glass max-w-4xl mx-auto p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-teal/20 to-purple/20 opacity-30"></div>
            <h2 className="font-display text-4xl font-bold mb-6 relative z-10">Ready to start hacking?</h2>
            <p className="text-xl text-gray-300 mb-8 relative z-10">Join thousands of hackers who use HackRadar to find their next win.</p>
            <div className="flex justify-center relative z-10">
              <Link
                href="/discover"
                className="px-8 py-4 bg-white text-navy font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center gap-2"
              >
                <span>Browse Hackathons</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
