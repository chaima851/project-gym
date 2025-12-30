"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, Plus, Trash2, Clock } from "lucide-react"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const CLASS_TYPES = ["Yoga", "Zumba", "CrossFit", "Pilates", "Boxing", "Spinning", "HIIT"]

interface ClassSchedule {
  id: string
  day: string
  time: string
  type: string
  duration: string
  instructor: string
}

export default function SchedulePage() {
  const [classes, setClasses] = useState<ClassSchedule[]>([
    {
      id: "1",
      day: "Monday",
      time: "06:00",
      type: "Yoga",
      duration: "60",
      instructor: "Ahmed",
    },
    {
      id: "2",
      day: "Tuesday",
      time: "18:00",
      type: "Zumba",
      duration: "45",
      instructor: "Fatima",
    },
  ])

  const [newClass, setNewClass] = useState<Partial<ClassSchedule>>({
    day: "Monday",
    time: "06:00",
    type: "Yoga",
    duration: "60",
    instructor: "",
  })

  const [showForm, setShowForm] = useState(false)

  const handleAddClass = () => {
    if (newClass.day && newClass.time && newClass.type && newClass.instructor) {
      setClasses([
        ...classes,
        {
          id: Date.now().toString(),
          day: newClass.day as string,
          time: newClass.time as string,
          type: newClass.type as string,
          duration: newClass.duration || "60",
          instructor: newClass.instructor as string,
        },
      ])
      setNewClass({
        day: "Monday",
        time: "06:00",
        type: "Yoga",
        duration: "60",
        instructor: "",
      })
      setShowForm(false)
    }
  }

  const handleDeleteClass = (id: string) => {
    setClasses(classes.filter((c) => c.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/manager">
              <button className="text-slate-400 hover:text-white transition-colors">
                <ChevronLeft className="w-6 h-6" />
              </button>
            </Link>
            <h1 className="text-white font-semibold">Class Schedule</h1>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Class
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Add Class Form */}
        {showForm && (
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Add New Class</h2>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-slate-300 font-medium mb-2">Day</label>
                <select
                  value={newClass.day}
                  onChange={(e) => setNewClass({ ...newClass, day: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  {DAYS.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Time</label>
                <input
                  type="time"
                  value={newClass.time}
                  onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Class Type</label>
                <select
                  value={newClass.type}
                  onChange={(e) => setNewClass({ ...newClass, type: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  {CLASS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Duration (min)</label>
                <input
                  type="number"
                  value={newClass.duration}
                  onChange={(e) => setNewClass({ ...newClass, duration: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-slate-300 font-medium mb-2">Instructor</label>
              <input
                type="text"
                value={newClass.instructor}
                onChange={(e) => setNewClass({ ...newClass, instructor: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                placeholder="Instructor name"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddClass}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-semibold transition-colors"
              >
                Add Class
              </button>
            </div>
          </div>
        )}

        {/* Schedule by Day */}
        <div className="space-y-4">
          {DAYS.map((day) => {
            const dayClasses = classes.filter((c) => c.day === day)
            return (
              <div key={day} className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">{day}</h3>

                {dayClasses.length === 0 ? (
                  <p className="text-slate-400">No classes scheduled</p>
                ) : (
                  <div className="space-y-3">
                    {dayClasses.map((cls) => (
                      <div key={cls.id} className="bg-slate-700/50 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-emerald-500" />
                            <div>
                              <p className="text-white font-semibold">
                                {cls.type} - {cls.time}
                              </p>
                              <p className="text-slate-400 text-sm">
                                {cls.duration} min • Instructor: {cls.instructor}
                              </p>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteClass(cls.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
