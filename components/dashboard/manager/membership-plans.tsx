import { Gym } from "@/lib/mock-data"
import { Check } from "lucide-react"

interface MembershipPlansProps {
    gym: Gym
}

export function MembershipPlans({ gym }: MembershipPlansProps) {
    return (
        <div>
            <h3 className="text-xl font-semibold text-white mb-4">Membership Plans</h3>
            <p className="text-slate-400 mb-4">Contact admin to update pricing structures.</p>
            <div className="grid md:grid-cols-2 gap-6">
                {gym.plans.map((plan, index) => (
                    <div key={index} className="bg-slate-800 border border-slate-700 rounded-lg p-4 opacity-75">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-white">{plan.name}</h4>
                            <span className="text-emerald-500 font-bold">{plan.price} DZD</span>
                        </div>
                        <p className="text-sm text-slate-400 mb-2">{plan.period}</p>
                        <ul className="text-sm text-slate-300 space-y-1">
                            {plan.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <Check className="w-3 h-3 text-emerald-500" /> {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}
