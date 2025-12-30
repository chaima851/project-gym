// Predefined lists of gym equipment and services
// Used for structured data entry and filtering

export const EQUIPMENT_LIST = [
    "Poids libres",
    "Cardio-training",
    "Machines guidées",
    "Tapis de course",
    "Vélos",
    "Rameurs",
    "Piscine",
    "Sauna",
    "Hammam",
    "Espace yoga",
    "Ring de boxe",
    "Salle de spinning",
    "Équipement CrossFit",
    "Salle de stretching",
] as const

export const SERVICES_LIST = [
    "Coach personnel",
    "Cours collectifs",
    "Garderie",
    "Vestiaires",
    "Douches",
    "Parking",
    "WiFi gratuit",
    "Réservée aux femmes",
    "Nutrition",
    "Physiothérapie",
    "Casiers sécurisés",
    "Café/Bar",
    "Boutique",
    "Climatisation",
] as const

export const COURSE_TYPES = [
    "Yoga",
    "Zumba",
    "CrossFit",
    "Pilates",
    "Spinning",
    "Body Combat",
    "Body Pump",
    "Cardio",
    "Musculation",
    "Boxe",
    "Danse",
    "Stretching",
    "HIIT",
    "Aquagym",
] as const

export const DAYS_OF_WEEK = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
    "Dimanche",
] as const

export type Equipment = typeof EQUIPMENT_LIST[number]
export type Service = typeof SERVICES_LIST[number]
export type CourseType = typeof COURSE_TYPES[number]
export type DayOfWeek = typeof DAYS_OF_WEEK[number]
