"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { MapPin, Save, Building, Calendar, CreditCard, Loader2 } from "lucide-react"
import { GYMS, Gym } from "@/lib/mock-data"
import { GymDetailsForm } from "@/components/dashboard/manager/gym-details-form"
import { ScheduleManager } from "@/components/dashboard/manager/schedule-manager"
import { MembershipPlans } from "@/components/dashboard/manager/membership-plans"
import { toast } from "sonner"

// Mock logged in manager's gym (using ID 1 for demo)
const INITIAL_GYM = GYMS[0]

export default function ManagerDashboard() {
  const [gym, setGym] = useState<Gym>(INITIAL_GYM)

  useEffect(() => {
    // Check if there's a newly registered gym in localStorage
    const storedGym = localStorage.getItem("managerGym")
    if (storedGym) {
      try {
        setGym(JSON.parse(storedGym))
        // Optional: Clear it so next login uses default, or keep it for persistence in this demo
        // localStorage.removeItem("managerGym") 
      } catch (e) {
        console.error("Failed to parse stored gym", e)
      }
    }
  }, [])
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<"details" | "schedule" | "plans">("details")

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success("Changes saved successfully!")
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">DZ-Fit Manager</span>
            </Link>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save Changes
              </>
            )}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-slate-800 pb-1">
          <button
            onClick={() => setActiveTab("details")}
            className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${activeTab === "details" ? "text-emerald-500 border-b-2 border-emerald-500" : "text-slate-400 hover:text-white"
              }`}
          >
            <Building className="w-4 h-4" /> Gym Details
          </button>
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${activeTab === "schedule" ? "text-emerald-500 border-b-2 border-emerald-500" : "text-slate-400 hover:text-white"
              }`}
          >
            <Calendar className="w-4 h-4" /> Class Schedule
          </button>
          <button
            onClick={() => setActiveTab("plans")}
            className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${activeTab === "plans" ? "text-emerald-500 border-b-2 border-emerald-500" : "text-slate-400 hover:text-white"
              }`}
          >
            <CreditCard className="w-4 h-4" /> Membership Plans
          </button>
        </div>

        {/* Content */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          {activeTab === "details" && (
            <GymDetailsForm gym={gym} setGym={setGym} />
          )}

          {activeTab === "schedule" && (
            <ScheduleManager gym={gym} setGym={setGym} />
          )}

          {activeTab === "plans" && (
            <MembershipPlans gym={gym} />
          )}
        </div>
      </div >
    </div >
  )
}
