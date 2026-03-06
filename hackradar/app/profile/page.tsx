"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { BellRing, MapPin, Tag, User, Save, Bell, Smartphone, Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState("preferences")
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
    const [user, setUser] = useState<any>(null)

    // Form State
    const [country, setCountry] = useState("")
    const [stateName, setStateName] = useState("")
    const [city, setCity] = useState("")
    const [includeOnline, setIncludeOnline] = useState(true)
    const [selectedThemes, setSelectedThemes] = useState<string[]>([])
    const [notifyEmail, setNotifyEmail] = useState(true)

    const supabase = createClient()

    const themes = [
        "AI/ML", "Web3", "HealthTech", "FinTech", "Cybersecurity",
        "Open Innovation", "Climate Tech", "Social Impact", "EdTech", "IoT/Hardware"
    ]

    useEffect(() => {
        async function loadProfile() {
            try {
                const { data: { user } } = await supabase.auth.getUser()
                if (!user) return
                setUser(user)

                const { data: prefs, error } = await supabase
                    .from('user_preferences')
                    .select('*')
                    .eq('user_id', user.id)
                    .single()

                if (error && error.code !== 'PGRST116') {
                    console.error('Error fetching preferences', error)
                }

                if (prefs) {
                    setCountry(prefs.country || "")
                    setStateName(prefs.state || "")
                    setCity(prefs.city || "")
                    setIncludeOnline(prefs.include_online ?? true)
                    setSelectedThemes(prefs.themes || [])
                    setNotifyEmail(prefs.notify_email ?? true)
                } else {
                    // If no prefs exist, auto-detect location
                    detectLocation()
                }
            } catch (e) {
                console.error(e)
            } finally {
                setIsLoading(false)
            }
        }

        loadProfile()
    }, [])

    const detectLocation = async () => {
        try {
            const res = await fetch('https://ipapi.co/json/')
            const data = await res.json()
            if (data.country_name) setCountry(data.country_name)
            if (data.region) setStateName(data.region)
            if (data.city) setCity(data.city)
        } catch (e) {
            console.error('Failed to detect location', e)
        }
    }

    const toggleTheme = (theme: string) => {
        setSelectedThemes(prev =>
            prev.includes(theme)
                ? prev.filter(t => t !== theme)
                : [...prev, theme]
        )
    }

    const handleSave = async () => {
        if (!user) return
        setIsSaving(true)
        setMessage(null)

        try {
            const { error } = await supabase
                .from('user_preferences')
                .upsert({
                    user_id: user.id,
                    country,
                    state: stateName,
                    city,
                    include_online: includeOnline,
                    themes: selectedThemes,
                    notify_email: notifyEmail,
                    notify_browser: true, // stub
                    updated_at: new Date().toISOString()
                })

            if (error) throw error
            setMessage({ type: 'success', text: 'Preferences saved successfully!' })
            setTimeout(() => setMessage(null), 3000)
        } catch (error: any) {
            console.error(error)
            setMessage({ type: 'error', text: 'Failed to save preferences.' })
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-teal animate-spin" />
        </div>
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen">
            <div className="mb-8 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal to-purple flex items-center justify-center text-xl font-bold uppercase">
                    {user?.email?.charAt(0) || 'H'}
                </div>
                <div>
                    <h1 className="font-display text-3xl font-bold">Your Profile</h1>
                    <p className="text-gray-400">Manage your preferences and notifications</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar Nav */}
                <div className="space-y-2">
                    <button
                        onClick={() => setActiveTab("preferences")}
                        className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === "preferences" ? "bg-white/10 text-white font-medium" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <User className="w-5 h-5" /> Preferences
                    </button>
                    <button
                        onClick={() => setActiveTab("notifications")}
                        className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === "notifications" ? "bg-white/10 text-white font-medium" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <Bell className="w-5 h-5" /> Notifications
                    </button>
                </div>

                {/* Form Content */}
                <div className="md:col-span-3">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass rounded-2xl p-6 md:p-8 relative"
                    >
                        {activeTab === "preferences" && (
                            <div className="space-y-8">
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <h2 className="text-xl font-bold flex items-center gap-2">
                                            <MapPin className="w-5 h-5 text-teal" /> Your Region
                                        </h2>
                                        <button
                                            onClick={detectLocation}
                                            className="text-xs text-teal hover:underline bg-teal/10 px-2 py-1 rounded"
                                        >
                                            Auto-detect
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-400 mb-4">We'll notify you about hackathons happening near you.</p>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <input
                                            placeholder="Country"
                                            value={country}
                                            onChange={e => setCountry(e.target.value)}
                                            className="bg-charcoal border border-white/10 rounded-md px-4 py-2 text-white w-full focus:outline-none focus:ring-1 focus:ring-teal"
                                        />
                                        <input
                                            placeholder="State/Province"
                                            value={stateName}
                                            onChange={e => setStateName(e.target.value)}
                                            className="bg-charcoal border border-white/10 rounded-md px-4 py-2 text-white w-full focus:outline-none focus:ring-1 focus:ring-teal"
                                        />
                                        <input
                                            placeholder="City"
                                            value={city}
                                            onChange={e => setCity(e.target.value)}
                                            className="bg-charcoal border border-white/10 rounded-md px-4 py-2 text-white w-full focus:outline-none focus:ring-1 focus:ring-teal"
                                        />
                                    </div>

                                    <div className="mt-4 flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="pref-online"
                                            checked={includeOnline}
                                            onChange={e => setIncludeOnline(e.target.checked)}
                                            className="rounded border-white/20 bg-charcoal text-teal focus:ring-teal/30"
                                        />
                                        <label htmlFor="pref-online" className="text-sm text-gray-300">
                                            Also alert me about global purely online hackathons
                                        </label>
                                    </div>
                                </div>

                                <hr className="border-white/5" />

                                <div>
                                    <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                                        <Tag className="w-5 h-5 text-purple" /> Interests & Themes
                                    </h2>
                                    <p className="text-sm text-gray-400 mb-4">Select the topics you care about most.</p>

                                    <div className="flex flex-wrap gap-2">
                                        {themes.map(t => {
                                            const isSelected = selectedThemes.includes(t)
                                            return (
                                                <Badge
                                                    key={t}
                                                    variant="outline"
                                                    onClick={() => toggleTheme(t)}
                                                    className={`cursor-pointer px-3 py-1.5 transition-colors ${isSelected
                                                            ? "bg-purple/20 border-purple text-white hover:bg-purple/30"
                                                            : "border-white/10 text-gray-400 hover:border-white/30"
                                                        }`}
                                                >
                                                    {t}
                                                </Badge>
                                            )
                                        })}
                                    </div>
                                </div>

                            </div>
                        )}

                        {activeTab === "notifications" && (
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                                        <BellRing className="w-5 h-5 text-coral" /> Alert Settings
                                    </h2>
                                    <p className="text-sm text-gray-400 mb-6">Choose how you want to be notified about new hackathons.</p>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                                            <div>
                                                <p className="font-medium text-white mb-1">Email Digest</p>
                                                <p className="text-sm text-gray-400">Receive a batched email when new matches are found.</p>
                                            </div>
                                            <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                                <input
                                                    type="checkbox"
                                                    id="toggleEmail"
                                                    checked={notifyEmail}
                                                    onChange={e => setNotifyEmail(e.target.checked)}
                                                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-teal transition-transform duration-200 translate-x-6"
                                                />
                                                <label htmlFor="toggleEmail" className="toggle-label block overflow-hidden h-6 rounded-full bg-teal cursor-pointer"></label>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl opacity-50 pointer-events-none">
                                            <div>
                                                <p className="font-medium text-white flex items-center gap-2">
                                                    <Smartphone className="w-4 h-4" /> Browser Push Notifications
                                                </p>
                                                <p className="text-sm text-gray-400">Coming soon in Phase 6.5</p>
                                            </div>
                                            <button disabled className="px-4 py-2 text-sm bg-white/10 rounded-md text-white font-medium">
                                                Enable Push
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="pt-8 flex items-center justify-between border-t border-white/5 mt-8">
                            <div>
                                {message && (
                                    <span className={`text-sm ${message.type === 'success' ? 'text-teal' : 'text-coral'}`}>
                                        {message.text}
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="flex items-center gap-2 px-6 py-2.5 bg-teal text-navy font-bold rounded-lg hover:bg-teal/90 transition-all disabled:opacity-70"
                            >
                                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                Save Preferences
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Custom styles for the toggle switch in this component */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .toggle-checkbox:checked {
          right: 0;
          border-color: #00F5D4;
        }
        .toggle-checkbox:checked + .toggle-label {
          background-color: #00F5D4;
        }
        .toggle-checkbox:not(:checked) {
          border-color: #4B5563;
        }
        .toggle-checkbox:not(:checked) + .toggle-label {
          background-color: #4B5563;
        }
      `}} />
        </div>
    )
}
