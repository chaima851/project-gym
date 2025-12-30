import { User } from "@/lib/admin-data"
import { Ban, Check, Trash2 } from "lucide-react"
import { toast } from "sonner"

interface UsersTableProps {
    users: User[]
    setUsers: (users: User[]) => void
}

export function UsersTable({ users, setUsers }: UsersTableProps) {
    const handleBanUser = (id: number) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: "banned" } : u))
        toast.success("User has been banned")
    }

    const handleDeleteUser = (id: number) => {
        setUsers(users.filter(u => u.id !== id))
        toast.success("User has been deleted")
    }

    const handleActivateUser = (id: number) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: "active" } : u))
        toast.success("User has been activated")
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-950 text-slate-400 text-sm uppercase">
                    <tr>
                        <th className="px-6 py-3">Name</th>
                        <th className="px-6 py-3">Email</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Joined</th>
                        <th className="px-6 py-3">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {users.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4 text-white font-medium">{user.name}</td>
                            <td className="px-6 py-4 text-slate-400">{user.email}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                                    }`}>
                                    {user.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-400">{user.joinDate}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    {user.status === 'active' ? (
                                        <button
                                            onClick={() => handleBanUser(user.id)}
                                            className="p-2 text-amber-500 hover:bg-amber-500/10 rounded-lg"
                                            title="Ban User"
                                        >
                                            <Ban className="w-4 h-4" />
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleActivateUser(user.id)}
                                            className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg"
                                            title="Activate User"
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDeleteUser(user.id)}
                                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                                        title="Delete User"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
