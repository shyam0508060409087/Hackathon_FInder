import Link from 'next/link'
import { Radar, Github, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="border-t border-white/5 glass mt-auto">
            <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Radar className="w-5 h-5 text-teal" />
                        <span className="font-display font-bold text-lg">
                            Hack<span className="text-teal">Radar</span>
                        </span>
                    </div>

                    <p className="text-sm text-gray-400">
                        Built for hackers, by hackers. Never miss a hackathon again.
                    </p>

                    <div className="flex items-center space-x-4">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <span className="sr-only">Twitter</span>
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <span className="sr-only">LinkedIn</span>
                            <Linkedin className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
                    <div className="flex space-x-4">
                        <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
                    </div>
                    <p>&copy; {new Date().getFullYear()} HackRadar. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
