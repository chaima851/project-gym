import { Gym, Class } from "@/lib/mock-data"
import { Plus, Trash2 } from "lucide-react"

interface ScheduleManagerProps {
    gym: Gym
    setGym: (gym: Gym) => void
}

export function ScheduleManager({ gym, setGym }: ScheduleManagerProps) {
    const handleAddClass = () => {
        const newClass: Class = {
            day: "Monday",
            time: "09:00",
            name: "New Class",
            instructor: "Instructor Name",
        }
        setGym({ ...gym, schedule: [...gym.schedule, newClass] })
    }

    const handleRemoveClass = (index: number) => {
        const newSchedule = [...gym.schedule]
        newSchedule.splice(index, 1)
        setGym({ ...gym, schedule: newSchedule })
    }

    const handleUpdateClass = (index: number, field: keyof Class, value: string) => {
        const newSchedule = [...gym.schedule]
        newSchedule[index] = { ...newSchedule[index], [field]: value }
        setGym({ ...gym, schedule: newSchedule })
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-white">Weekly Class Schedule</h3>
                <button
                    onClick={handleAddClass}
                    className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Class
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-slate-300">
                    <thead className="text-slate-400 border-b border-slate-700">
                        <tr>
                            <th className="py-2 px-4">Day</th>
                            <th className="py-2 px-4">Time</th>
                            <th className="py-2 px-4">Class Name</th>
                            <th className="py-2 px-4">Instructor</th>
                            <th className="py-2 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {gym.schedule.map((cls, index) => (
                            <tr key={index} className="border-b border-slate-700/50">
                                <td className="p-2">
                                    <select
                                        value={cls.day}
                                        onChange={(e) => handleUpdateClass(index, "day", e.target.value)}
                                        className="bg-slate-800 border border-slate-700 text-white rounded px-2 py-1 focus:outline-none focus:border-emerald-500"
                                    >
                                        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => (
                                            <option key={day} value={day}>{day}</option>
                                        ))}
                                    </select>
                                </td>
                                <td className="p-2">
                                    <input
                                        type="time"
                                        value={cls.time}
                                        onChange={(e) => handleUpdateClass(index, "time", e.target.value)}
                                        className="bg-slate-800 border border-slate-700 text-white rounded px-2 py-1 focus:outline-none focus:border-emerald-500"
                                    />
                                </td>
                                <td className="p-2">
                                    <input
                                        type="text"
                                        value={cls.name}
                                        onChange={(e) => handleUpdateClass(index, "name", e.target.value)}
                                        className="bg-slate-800 border border-slate-700 text-white rounded px-2 py-1 focus:outline-none focus:border-emerald-500"
                                    />
                                </td>
                                <td className="p-2">
                                    <input
                                        type="text"
                                        value={cls.instructor}
                                        onChange={(e) => handleUpdateClass(index, "instructor", e.target.value)}
                                        className="bg-slate-800 border border-slate-700 text-white rounded px-2 py-1 focus:outline-none focus:border-emerald-500"
                                    />
                                </td>
                                <td className="p-2">
                                    <button
                                        onClick={() => handleRemoveClass(index)}
                                        className="text-red-400 hover:text-red-300 p-1"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {gym.schedule.length === 0 && (
                    <div className="text-center py-8 text-slate-500">
                        No classes scheduled. Add one to get started.
                    </div>
                )}
            </div>
        </div>
    )
}
