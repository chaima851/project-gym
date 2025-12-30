"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { MapPin, Building, User, Mail, Lock, Phone, ArrowRight, Loader2, MapPinned } from "lucide-react"
import { useRouter } from "next/navigation"
import { geocodeAddress, isInAlgeria } from "@/lib/geocoding"

// Dynamic import to avoid SSR issues
const ValidationMap = dynamic(() => import("@/components/validation-map"), {
    ssr: false,
    loading: () => <div className="h-64 bg-slate-800 rounded-lg animate-pulse" />,
})

export default function RegisterGymPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [isGeocoding, setIsGeocoding] = useState(false)
    const [geocodeError, setGeocodeError] = useState("")
    const [showMap, setShowMap] = useState(false)
    const [formData, setFormData] = useState({
        managerName: "",
        email: "",
        password: "",
        gymName: "",
        address: "",
        phone: "",
        lat: "",
        lng: "",
    })

    // Show map when coordinates are available
    useEffect(() => {
        if (formData.lat && formData.lng) {
            setShowMap(true)
        }
    }, [formData.lat, formData.lng])

    const handleGeocode = async () => {
        if (!formData.address) {
            setGeocodeError("Veuillez saisir une adresse d'abord")
            return
        }

        setIsGeocoding(true)
        setGeocodeError("")

        try {
            const result = await geocodeAddress(formData.address)

            if (!result) {
                setGeocodeError("Adresse introuvable. Veuillez vérifier et réessayer.")
                return
            }

            if (!isInAlgeria(result.lat, result.lng)) {
                setGeocodeError("L'adresse doit être en Algérie")
                return
            }

            setFormData({
                ...formData,
                lat: result.lat.toFixed(6),
                lng: result.lng.toFixed(6),
            })
        } catch (error) {
            setGeocodeError("Erreur lors du géocodage. Veuillez réessayer.")
        } finally {
            setIsGeocoding(false)
        }
    }

    const handleMapPositionChange = (lat: number, lng: number) => {
        setFormData({
            ...formData,
            lat: lat.toFixed(6),
            lng: lng.toFixed(6),
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Validate coordinates are in Algeria
        const lat = parseFloat(formData.lat)
        const lng = parseFloat(formData.lng)

        if (!isInAlgeria(lat, lng)) {
            setGeocodeError("Les coordonnées doivent être en Algérie")
            return
        }

        setIsLoading(true)

        // Mock registration delay
        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Store new gym data for demo purposes
        const newGymData = {
            id: Date.now(),
            name: formData.gymName,
            address: formData.address,
            lat: parseFloat(formData.lat),
            lng: parseFloat(formData.lng),
            phone: formData.phone,
            email: formData.email,
            description: "Welcome to your new gym! Update this description.",
            equipment: [],
            services: [],
            facilities: [],
            openingHours: "09:00 - 22:00",
            rating: 0,
            reviews: 0,
            images: [],
            plans: [],
            schedule: []
        }
        localStorage.setItem("managerGym", JSON.stringify(newGymData))

        // Redirect to manager dashboard
        router.push("/dashboard/manager")
    }

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col">
            {/* Header */}
            <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white">DZ-Fit</span>
                    </Link>
                    <Link href="/login" className="text-slate-400 hover:text-white transition-colors">
                        Already have an account? Login
                    </Link>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center p-4 py-8">
                <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Register Your Gym</h1>
                        <p className="text-slate-400">Join DZ-Fit and reach thousands of fitness enthusiasts.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Manager Details */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-2">Manager Details</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="John Doe"
                                            value={formData.managerName}
                                            onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <input
                                            type="email"
                                            required
                                            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <input
                                            type="password"
                                            required
                                            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="••••••••"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Gym Details */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-2">Gym Information</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Gym Name</label>
                                    <div className="relative">
                                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="PowerFit Gym"
                                            value={formData.gymName}
                                            onChange={(e) => setFormData({ ...formData, gymName: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Address</label>
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                            <input
                                                type="text"
                                                required
                                                className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                                placeholder="Rue Didouche Mourad, Alger"
                                                value={formData.address}
                                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleGeocode}
                                            disabled={isGeocoding || !formData.address}
                                            className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 px-4 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                                        >
                                            {isGeocoding ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    Géocodage...
                                                </>
                                            ) : (
                                                <>
                                                    <MapPinned className="w-4 h-4" />
                                                    Géocoder
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    {geocodeError && <p className="text-red-400 text-sm mt-1">{geocodeError}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Phone Number</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <input
                                            type="tel"
                                            required
                                            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="+213 555 123 456"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Location Coordinates */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-2">Location Coordinates</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Latitude</label>
                                    <input
                                        type="number"
                                        step="any"
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                        placeholder="36.7528"
                                        value={formData.lat}
                                        onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Longitude</label>
                                    <input
                                        type="number"
                                        step="any"
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
                                        placeholder="3.0420"
                                        value={formData.lng}
                                        onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                                    />
                                </div>
                                <p className="text-xs text-slate-500 md:col-span-2">
                                    Utilisez le bouton "Géocoder" pour remplir automatiquement, ou saisissez manuellement.
                                </p>
                            </div>

                            {/* Validation Map */}
                            {showMap && formData.lat && formData.lng && (
                                <div className="mt-4">
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Validation de l'emplacement</label>
                                    <ValidationMap
                                        lat={parseFloat(formData.lat)}
                                        lng={parseFloat(formData.lng)}
                                        onPositionChange={handleMapPositionChange}
                                    />
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                "Creating Account..."
                            ) : (
                                <>
                                    Register Gym <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    )
}
