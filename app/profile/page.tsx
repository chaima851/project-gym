"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Mail, Phone, User, LogOut, Heart, Calendar, Edit2 } from "lucide-react"

const USER_PROFILE = {
  name: "Ahmed Mohamed",
  email: "ahmed@example.com",
  phone: "+213 23 456 7890",
  joinDate: "January 2024",
  bio: "Fitness enthusiast passionate about health and wellness",
  profileImage: "/placeholder.svg?key=profile1",
  totalReviews: 24,
  helpfulReviews: 156,
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState(USER_PROFILE)
  const [formData, setFormData] = useState(USER_PROFILE)

  const handleSave = () => {
    setProfile(formData)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard/user">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">DZ-Fit</span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/profile/favorites">
              <button className="text-slate-400 hover:text-emerald-500 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </Link>
            <button className="text-slate-400 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{profile.name}</h1>
                <p className="text-slate-400 mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Member since {profile.joinDate}
                </p>
                <p className="text-slate-300 max-w-md">{profile.bio}</p>
              </div>
            </div>

            <button
              onClick={() => {
                if (isEditing) {
                  handleSave()
                } else {
                  setIsEditing(true)
                }
              }}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              {isEditing ? "Save" : "Edit Profile"}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-700/50 p-4 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Reviews Written</p>
              <p className="text-2xl font-bold text-emerald-400">{profile.totalReviews}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Helpful Votes</p>
              <p className="text-2xl font-bold text-emerald-400">{profile.helpfulReviews}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded-lg">
              <p className="text-slate-400 text-sm mb-1">Followers</p>
              <p className="text-2xl font-bold text-emerald-400">234</p>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {isEditing && (
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-slate-300 font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 resize-none"
                  rows={4}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setFormData(profile)
                  }}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-semibold transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contact Info */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white font-medium">{profile.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-slate-400 text-sm">Phone</p>
                <p className="text-white font-medium">{profile.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Preferences</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Email Notifications</p>
                <p className="text-slate-400 text-sm">Receive updates about new gyms and reviews</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-500" />
            </div>

            <div className="border-t border-slate-700 pt-4 flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Location Tracking</p>
                <p className="text-slate-400 text-sm">Allow access to location for nearby gyms</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-500" />
            </div>

            <div className="border-t border-slate-700 pt-4 flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Dark Mode</p>
                <p className="text-slate-400 text-sm">Always use dark theme</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-500" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
