export interface User {
    id: number
    name: string
    email: string
    status: "active" | "banned"
    joinDate: string
}

export interface Manager {
    id: number
    name: string
    email: string
    gymName: string
    status: "active" | "pending" | "rejected"
    date: string
}

export const MOCK_USERS: User[] = [
    { id: 1, name: "Amine Benali", email: "amine@example.com", status: "active", joinDate: "2023-11-15" },
    { id: 2, name: "Sarah Kaci", email: "sarah@example.com", status: "active", joinDate: "2023-12-01" },
    { id: 3, name: "Karim Ziani", email: "karim@example.com", status: "banned", joinDate: "2023-10-20" },
]

export const MOCK_MANAGERS: Manager[] = [
    { id: 1, name: "Sofiane Feghouli", email: "sofiane@gym-power.com", gymName: "Power Gym", status: "pending", date: "2023-12-03" },
    { id: 2, name: "Riyad Mahrez", email: "riyad@city-fit.com", gymName: "City Fit", status: "active", date: "2023-11-10" },
    { id: 3, name: "Ismael Bennacer", email: "ismael@milan-sport.com", gymName: "Milan Sport", status: "rejected", date: "2023-11-05" },
]
