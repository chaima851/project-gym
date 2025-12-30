export interface Plan {
  name: string
  price: number
  period: "Monthly" | "Yearly" | "Per Session"
  features: string[]
}

export interface Class {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday"
  time: string
  name: string
  instructor: string
}

export interface Gym {
  id: number
  name: string
  address: string
  lat: number
  lng: number
  rating: number
  reviews: number
  distance?: number
  description: string
  equipment: string[]
  services: string[]
  facilities: string[]
  openingHours: string
  phone: string
  email: string
  image: string
  images: string[]
  plans: Plan[]
  schedule: Class[]
}

export const GYMS: Gym[] = [
  {
    id: 1,
    name: "FitZone Hydra",
    address: "Hydra, Algiers",
    lat: 36.7538,
    lng: 3.0588,
    rating: 4.8,
    reviews: 128,
    description: "Premium fitness center with state-of-the-art equipment and professional trainers. We offer a wide range of classes and personalized training programs to help you achieve your fitness goals.",
    equipment: ["Technogym", "Free Weights", "Cardio Area", "CrossFit Rig", "Smith Machine", "Cable Crossover"],
    services: ["Personal Training", "Group Classes", "Nutrition Consultation", "Physiotherapy"],
    facilities: ["Sauna", "Showers", "Lockers", "Parking", "WiFi", "Juice Bar"],
    openingHours: "06:00 - 23:00",
    phone: "+213 23 456 789",
    email: "contact@fitzone-hydra.com",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1375&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?q=80&w=1374&auto=format&fit=crop"
    ],
    plans: [
      {
        name: "Basic",
        price: 4000,
        period: "Monthly",
        features: ["Access to gym floor", "Locker usage"],
      },
      {
        name: "Premium",
        price: 7000,
        period: "Monthly",
        features: ["Access to gym floor", "Group classes", "Sauna access", "1 PT session/month"],
      },
    ],
    schedule: [
      { day: "Monday", time: "09:00", name: "Yoga Flow", instructor: "Sarah" },
      { day: "Monday", time: "18:00", name: "HIIT", instructor: "Mike" },
      { day: "Tuesday", time: "10:00", name: "Pilates", instructor: "Sarah" },
      { day: "Wednesday", time: "19:00", name: "Zumba", instructor: "Maria" },
      { day: "Friday", time: "17:00", name: "CrossFit", instructor: "John" },
    ],
  },
  {
    id: 2,
    name: "PowerGym El Biar",
    address: "El Biar, Algiers",
    lat: 36.7689,
    lng: 3.0317,
    rating: 4.5,
    reviews: 85,
    description: "Old school gym for serious lifters. No nonsense, just gains. Heavy weights and a motivating atmosphere.",
    equipment: ["Hammer Strength", "Heavy Dumbbells", "Power Racks", "Deadlift Platform", "Bench Press"],
    services: ["Powerlifting Coaching", "Strength Training"],
    facilities: ["Showers", "Lockers"],
    openingHours: "08:00 - 22:00",
    phone: "+213 55 123 456",
    email: "info@powergym.dz",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop"
    ],
    plans: [
      {
        name: "Standard",
        price: 3000,
        period: "Monthly",
        features: ["Unlimited access"],
      },
    ],
    schedule: [],
  },
  {
    id: 3,
    name: "AquaFit Club",
    address: "Sidi Yahia, Algiers",
    lat: 36.7456,
    lng: 3.0421,
    rating: 4.9,
    reviews: 210,
    description: "Luxury wellness center featuring a large swimming pool and spa. The perfect place to relax and stay fit.",
    equipment: ["Pool", "Yoga Studio", "Pilates Reformers", "Treadmills", "Ellipticals"],
    services: ["Swimming Lessons", "Aqua Gym", "Massage", "Hydrotherapy"],
    facilities: ["Swimming Pool", "Spa", "Steam Room", "Valet Parking", "Towel Service"],
    openingHours: "07:00 - 22:00",
    phone: "+213 21 987 654",
    email: "wellness@aquafit.com",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1375&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1375&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1561214078-f3247647fc5e?q=80&w=1470&auto=format&fit=crop"
    ],
    plans: [
      {
        name: "Pool Only",
        price: 6000,
        period: "Monthly",
        features: ["Pool access", "Steam room"],
      },
      {
        name: "Full Access",
        price: 12000,
        period: "Monthly",
        features: ["All facilities access", "2 Massages/month"],
      },
    ],
    schedule: [
      { day: "Monday", time: "08:00", name: "Aqua Aerobics", instructor: "Lisa" },
      { day: "Wednesday", time: "18:00", name: "Swim Squad", instructor: "Tom" },
      { day: "Saturday", time: "10:00", name: "Kids Swim", instructor: "Lisa" },
    ],
  },
  {
    id: 4,
    name: "Iron Paradise",
    address: "Bab Ezzouar, Algiers",
    lat: 36.7214,
    lng: 3.1932,
    rating: 4.6,
    reviews: 150,
    description: "Modern gym located in the business district, perfect for after-work workouts. Open 24/7 for your convenience.",
    equipment: ["Life Fitness", "Matrix", "Spinning Studio", "Functional Area"],
    services: ["Corporate Wellness", "Spinning Classes", "Virtual Classes"],
    facilities: ["Juice Bar", "Coworking Space", "Showers", "WiFi"],
    openingHours: "24/7",
    phone: "+213 77 000 111",
    email: "hello@ironparadise.dz",
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1469&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1469&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534258936925-c48947387e3b?q=80&w=1470&auto=format&fit=crop"
    ],
    plans: [
      {
        name: "Off-Peak",
        price: 3500,
        period: "Monthly",
        features: ["Access 09:00 - 16:00"],
      },
      {
        name: "Unlimited",
        price: 5500,
        period: "Monthly",
        features: ["24/7 Access"],
      },
    ],
    schedule: [
      { day: "Tuesday", time: "18:30", name: "Spinning", instructor: "Alex" },
      { day: "Thursday", time: "18:30", name: "Spinning", instructor: "Alex" },
    ],
  },
  {
    id: 5,
    name: "CrossFit Algiers",
    address: "Dely Ibrahim, Algiers",
    lat: 36.7582,
    lng: 2.9945,
    rating: 4.7,
    reviews: 95,
    description: "The first official CrossFit affiliate in the area. High intensity workouts and a strong community.",
    equipment: ["Rogue Fitness", "Assault Bikes", "Rowers", "SkiErgs", "Plyo Boxes"],
    services: ["CrossFit Classes", "Olympic Lifting", "Gymnastics"],
    facilities: ["Showers", "Community Lounge"],
    openingHours: "06:00 - 21:00",
    phone: "+213 66 789 012",
    email: "box@crossfitalgiers.com",
    image: "https://images.unsplash.com/photo-1517963879466-e9b5ce382569?q=80&w=1471&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517963879466-e9b5ce382569?q=80&w=1471&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521805103424-d8f8430e8933?q=80&w=1470&auto=format&fit=crop"
    ],
    plans: [
      {
        name: "10 Sessions",
        price: 8000,
        period: "Per Session",
        features: ["Valid for 3 months"],
      },
      {
        name: "Unlimited",
        price: 9000,
        period: "Monthly",
        features: ["Unlimited classes", "Open gym access"],
      },
    ],
    schedule: [
      { day: "Monday", time: "07:00", name: "WOD", instructor: "Coach K" },
      { day: "Monday", time: "18:00", name: "WOD", instructor: "Coach K" },
      { day: "Wednesday", time: "07:00", name: "WOD", instructor: "Coach K" },
      { day: "Friday", time: "18:00", name: "Team WOD", instructor: "Coach K" },
    ],
  },
]
