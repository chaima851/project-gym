"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Users, Building, Search } from "lucide-react"
import { MOCK_USERS, MOCK_MANAGERS } from "@/lib/admin-data"
import { StatsCards } from "@/components/dashboard/admin/stats-cards"
import { UsersTable } from "@/components/dashboard/admin/users-table"
import { ManagersTable } from "@/components/dashboard/admin/managers-table"

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<"users" | "managers">("users")
    const [users, setUsers] = useState(MOCK_USERS)
    const [managers, setManagers] = useState(MOCK_MANAGERS)
    const [searchTerm, setSearchTerm] = useState("")

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const filteredManagers = managers.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.gymName.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="min-h-screen bg-slate-950 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                                <MapPin className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">DZ-Fit Admin</span>
                        </Link>
                        <Link href="/explore" className="text-sm text-slate-400 hover:text-white transition-colors ml-4">
                            Go to Explore
                        </Link>
                    </div>
                    <div className="text-slate-400">
                        Super Admin
                    </div>
                </div>

                {/* Stats */}
                <StatsCards
                    totalUsers={users.length}
                    totalGyms={managers.filter(m => m.status === 'active').length}
                    pendingValidations={managers.filter(m => m.status === 'pending').length}
                />

                {/* Tabs */}
                <div className="flex gap-4 mb-6 border-b border-slate-800 pb-1">
                    <button
                        onClick={() => setActiveTab("users")}
                        className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${activeTab === "users" ? "text-blue-500 border-b-2 border-blue-500" : "text-slate-400 hover:text-white"
                            }`}
                    >
                        <Users className="w-4 h-4" /> Users Management
                    </button>
                    <button
                        onClick={() => setActiveTab("managers")}
                        className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${activeTab === "managers" ? "text-emerald-500 border-b-2 border-emerald-500" : "text-slate-400 hover:text-white"
                            }`}
                    >
                        <Building className="w-4 h-4" /> Gym Managers
                    </button>
                </div>

                {/* Content */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                    {/* Search Bar */}
                    <div className="p-4 border-b border-slate-800">
                        <div className="relative max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                            />
                        </div>
                    </div>

                    {activeTab === "users" ? (
                        <UsersTable users={filteredUsers} setUsers={setUsers} />
                    ) : (
                        <ManagersTable managers={filteredManagers} setManagers={setManagers} />
                    )}
                </div>
            </div>
        </div>
    )
}
