import { Users, Building, Check } from "lucide-react"

interface StatsCardsProps {
    totalUsers: number
    totalGyms: number
    pendingValidations: number
}

export function StatsCards({ totalUsers, totalGyms, pendingValidations }: StatsCardsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg">
                        <Users className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Total Users</p>
                        <h3 className="text-2xl font-bold text-white">{totalUsers}</h3>
                    </div>
                </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-lg">
                        <Building className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Total Gyms</p>
                        <h3 className="text-2xl font-bold text-white">{totalGyms}</h3>
                    </div>
                </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-500/10 rounded-lg">
                        <Check className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Pending Validations</p>
                        <h3 className="text-2xl font-bold text-white">{pendingValidations}</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}
