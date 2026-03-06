"use client"

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Radar, Menu, X, User, LogOut, Settings, LayoutDashboard } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import AuthModal from '@/components/auth/AuthModal'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
    const [user, setUser] = useState<any>(null)
    const supabase = createClient()

    useEffect(() => {
        // Get initial session
        const getUser = async () => {
            const { data } = await supabase.auth.getUser()
            setUser(data.user)
        }
        getUser()

        // Listen to changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setUser(session?.user || null)
                if (session) setIsAuthModalOpen(false)
            }
        )

        return () => subscription.unsubscribe()
    }, [])

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        setUser(null)
    }

    return (
        <>
            <nav className="sticky top-0 z-50 glass border-b border-white/5">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <Link href="/" className="flex items-center gap-2">
                                <Radar className="w-6 h-6 text-teal" />
                                <span className="font-display font-bold text-xl tracking-tight">
                                    Hack<span className="text-teal">Radar</span>
                                </span>
                            </Link>
                        </div>

                        <div className="hidden md:block">
                            <div className="ml-10 flex items-center space-x-6">
                                <Link href="/discover" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Discover
                                </Link>

                                {user ? (
                                    <>
                                        <Link href="/dashboard" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                            Dashboard
                                        </Link>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger className="focus:outline-none">
                                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal to-purple flex items-center justify-center text-white font-bold border-2 border-white/10 hover:border-white/30 transition-colors">
                                                    {user.email?.charAt(0).toUpperCase() || 'U'}
                                                </div>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-56 bg-charcoal border-white/10 text-gray-300">
                                                <DropdownMenuLabel className="border-b border-white/5 pb-2 mb-2">
                                                    <div className="flex flex-col space-y-1">
                                                        <p className="text-sm font-medium leading-none text-white">Account</p>
                                                        <p className="text-xs leading-none text-gray-500">{user.email}</p>
                                                    </div>
                                                </DropdownMenuLabel>
                                                <DropdownMenuItem asChild className="hover:bg-white/5 hover:text-white cursor-pointer focus:bg-white/5 focus:text-white">
                                                    <Link href="/dashboard" className="flex items-center">
                                                        <LayoutDashboard className="mr-2 h-4 w-4" />
                                                        <span>Dashboard</span>
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem asChild className="hover:bg-white/5 hover:text-white cursor-pointer focus:bg-white/5 focus:text-white">
                                                    <Link href="/profile" className="flex items-center">
                                                        <Settings className="mr-2 h-4 w-4" />
                                                        <span>Preferences</span>
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator className="bg-white/5" />
                                                <DropdownMenuItem
                                                    onClick={handleSignOut}
                                                    className="text-coral hover:bg-coral/10 hover:text-coral focus:bg-coral/10 focus:text-coral cursor-pointer"
                                                >
                                                    <LogOut className="mr-2 h-4 w-4" />
                                                    <span>Log out</span>
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => setIsAuthModalOpen(true)}
                                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm font-medium transition-all text-white"
                                    >
                                        <User className="w-4 h-4" />
                                        <span>Sign In</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="-mr-2 flex md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
                            >
                                <span className="sr-only">Open main menu</span>
                                {isOpen ? (
                                    <X className="block h-6 w-6" aria-hidden="true" />
                                ) : (
                                    <Menu className="block h-6 w-6" aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden glass border-t border-white/5"
                        >
                            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                                <Link
                                    href="/discover"
                                    className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Discover
                                </Link>
                                {user ? (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            href="/profile"
                                            className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Preferences
                                        </Link>
                                        <button
                                            onClick={() => {
                                                handleSignOut()
                                                setIsOpen(false)
                                            }}
                                            className="text-coral hover:text-coral/80 block w-full text-left px-3 py-2 rounded-md text-base font-medium"
                                        >
                                            Log out
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => {
                                            setIsAuthModalOpen(true)
                                            setIsOpen(false)
                                        }}
                                        className="text-teal hover:text-teal/80 block w-full text-left px-3 py-2 rounded-md text-base font-medium"
                                    >
                                        Sign In
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />
        </>
    )
}
