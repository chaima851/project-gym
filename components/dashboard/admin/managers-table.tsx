import { Manager } from "@/lib/admin-data"
import { Ban, Check, X } from "lucide-react"
import { toast } from "sonner"

interface ManagersTableProps {
    managers: Manager[]
    setManagers: (managers: Manager[]) => void
}

export function ManagersTable({ managers, setManagers }: ManagersTableProps) {
    const handleValidateManager = (id: number) => {
        setManagers(managers.map(m => m.id === id ? { ...m, status: "active" } : m))
        toast.success("Manager approved successfully")
    }

    const handleRejectManager = (id: number) => {
        setManagers(managers.map(m => m.id === id ? { ...m, status: "rejected" } : m))
        toast.success("Manager rejected")
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-950 text-slate-400 text-sm uppercase">
                    <tr>
                        <th className="px-6 py-3">Manager</th>
                        <th className="px-6 py-3">Gym Name</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Date</th>
                        <th className="px-6 py-3">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {managers.map((manager) => (
                        <tr key={manager.id} className="hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="text-white font-medium">{manager.name}</div>
                                <div className="text-sm text-slate-500">{manager.email}</div>
                            </td>
                            <td className="px-6 py-4 text-slate-300">{manager.gymName}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${manager.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' :
                                    manager.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                                        'bg-red-500/10 text-red-500'
                                    }`}>
                                    {manager.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-400">{manager.date}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    {manager.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleValidateManager(manager.id)}
                                                className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg"
                                                title="Approve"
                                            >
                                                <Check className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleRejectManager(manager.id)}
                                                className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                                                title="Reject"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </>
                                    )}
                                    {manager.status === 'active' && (
                                        <button
                                            onClick={() => handleRejectManager(manager.id)}
                                            className="p-2 text-amber-500 hover:bg-amber-500/10 rounded-lg"
                                            title="Suspend"
                                        >
                                            <Ban className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
