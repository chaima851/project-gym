"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, Save } from "lucide-react"

const EQUIPMENT_LIST = [
  "Weights",
  "Cardio",
  "Yoga",
  "Pool",
  "Sauna",
  "CrossFit",
  "Boxing",
  "Pilates",
  "Steam Room",
  "Basketball Court",
]

const SERVICES_LIST = [
  "Personal Training",
  "Group Classes",
  "Nutrition Consultation",
  "Physiotherapy",
  "Childcare",
  "Lockers",
]

export default function EditGymPage() {
  const [formData, setFormData] = useState({
    name: "FitZone Premium",
    address: "123 Main Street, Algiers",
    phone: "+213 23 456 7890",
    email: "info@fitzone.com",
    description: "Premium fitness center with state-of-the-art equipment and professional trainers.",
    openingHours: "06:00 - 22:00",
    equipment: ["Weights", "Cardio", "Yoga"],
    services: ["Personal Training", "Group Classes"],
  })

  const handleEquipmentToggle = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(item) ? prev.equipment.filter((e) => e !== item) : [...prev.equipment, item],
    }))
  }

  const handleServiceToggle = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(item) ? prev.services.filter((s) => s !== item) : [...prev.services, item],
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard/manager">
            <button className="text-slate-400 hover:text-white transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
          </Link>
          <h1 className="text-white font-semibold">Edit Gym Profile</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Basic Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-slate-300 font-medium mb-2">Gym Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Opening Hours</label>
                <input
                  type="text"
                  value={formData.openingHours}
                  onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                  placeholder="e.g. 06:00 - 22:00"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 resize-none"
                  rows={4}
                />
              </div>
            </div>
          </div>

          {/* Equipment */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Equipment & Facilities</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {EQUIPMENT_LIST.map((item) => (
                <button
                  key={item}
                  onClick={() => handleEquipmentToggle(item)}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    formData.equipment.includes(item)
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Services</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SERVICES_LIST.map((item) => (
                <button
                  key={item}
                  onClick={() => handleServiceToggle(item)}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    formData.services.includes(item)
                      ? "bg-blue-500 text-white"
                      : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Link href="/dashboard/manager" className="flex-1">
              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-semibold transition-colors">
                Cancel
              </button>
            </Link>
            <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
