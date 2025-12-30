"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Filter, MapIcon, MapPinIcon, LogOut } from "lucide-react"
import GymCard from "@/components/gym-card"
import dynamic from "next/dynamic"
import { GYMS } from "@/lib/mock-data"

const GymMap = dynamic(() => import("@/components/gym-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-500">
      Loading Map...
    </div>
  ),
})

export default function UserDashboard() {
  const [gyms, setGyms] = useState(GYMS)
  const [showMap, setShowMap] = useState(false)
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([])
  const [searchDistance, setSearchDistance] = useState(5)

  const equipment = ["Weights", "Cardio", "Yoga", "Pool", "CrossFit", "Boxing", "Pilates", "Spa"]

  const filteredGyms = gyms.filter((gym) => {
    const hasRequiredEquipment =
      selectedEquipment.length === 0 || selectedEquipment.some((eq) => gym.equipment.includes(eq))
    const isWithinDistance = (gym.distance || 0) <= searchDistance
    return hasRequiredEquipment && isWithinDistance
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">DZ-Fit</span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-6">Find Your Perfect Gym</h1>

          {/* Filters */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6 mb-6">
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-white mb-3">
                  <MapPinIcon className="w-5 h-5 text-emerald-500" />
                  <span className="font-semibold">Search Radius: {searchDistance} km</span>
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="20"
                  step="0.5"
                  value={searchDistance}
                  onChange={(e) => setSearchDistance(Number.parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-white mb-3">
                  <Filter className="w-5 h-5 text-emerald-500" />
                  <span className="font-semibold">Equipment & Services</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {equipment.map((eq) => (
                    <button
                      key={eq}
                      onClick={() =>
                        setSelectedEquipment((prev) =>
                          prev.includes(eq) ? prev.filter((e) => e !== eq) : [...prev, eq],
                        )
                      }
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${selectedEquipment.includes(eq)
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                        }`}
                    >
                      {eq}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowMap(false)}
                className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${!showMap ? "bg-emerald-500 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
              >
                List View
              </button>
              <button
                onClick={() => setShowMap(true)}
                className={`flex-1 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${showMap ? "bg-emerald-500 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
              >
                <MapIcon className="w-5 h-5" />
                Map View
              </button>
            </div>
          </div>

          {/* Results */}
          {!showMap ? (
            <>
              <div className="mb-4 text-slate-400">
                Found {filteredGyms.length} gym{filteredGyms.length !== 1 ? "s" : ""} matching your criteria
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGyms.map((gym) => (
                  <GymCard key={gym.id} gym={gym} />
                ))}
              </div>
            </>
          ) : (
            <div
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg overflow-hidden"
              style={{ height: "500px" }}
            >
              <GymMap gyms={filteredGyms} userLocation={null} />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
