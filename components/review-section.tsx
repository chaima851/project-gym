"use client"

import { useState } from "react"
import { Star, Send } from "lucide-react"

interface DetailedRatings {
  cleanliness: number
  equipment: number
  staff: number
  atmosphere: number
  value: number
}

interface Review {
  id: number
  author: string
  rating: number
  detailedRatings: DetailedRatings
  date: string
  comment: string
}

interface ReviewSectionProps {
  gymId: number
  currentRating: number
}

const SAMPLE_REVIEWS: Review[] = [
  {
    id: 1,
    author: "Ahmed M.",
    rating: 4.8,
    detailedRatings: { cleanliness: 5, equipment: 5, staff: 5, atmosphere: 4, value: 5 },
    date: "2 days ago",
    comment: "Great gym with excellent equipment. Very friendly staff and clean facilities.",
  },
  {
    id: 2,
    author: "Fatima K.",
    rating: 4.2,
    detailedRatings: { cleanliness: 4, equipment: 5, staff: 4, atmosphere: 3, value: 5 },
    date: "1 week ago",
    comment: "Good gym overall. A bit crowded during peak hours but manageable.",
  },
]

const CRITERIA = [
  { key: "cleanliness", label: "Cleanliness" },
  { key: "equipment", label: "Equipment" },
  { key: "staff", label: "Staff" },
  { key: "atmosphere", label: "Atmosphere" },
  { key: "value", label: "Value" },
] as const

export default function ReviewSection({ gymId, currentRating }: ReviewSectionProps) {
  const [ratings, setRatings] = useState<DetailedRatings>({
    cleanliness: 5,
    equipment: 5,
    staff: 5,
    atmosphere: 5,
    value: 5,
  })
  const [comment, setComment] = useState("")

  const handleSubmit = () => {
    // Calculate average rating
    const average = Object.values(ratings).reduce((a, b) => a + b, 0) / 5
    console.log("Submitting review:", { ratings, average, comment })
    setComment("")
    setRatings({ cleanliness: 5, equipment: 5, staff: 5, atmosphere: 5, value: 5 })
  }

  const handleRatingChange = (criteria: keyof DetailedRatings, value: number) => {
    setRatings(prev => ({ ...prev, [criteria]: value }))
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
      <h3 className="text-2xl font-bold text-white mb-6">Reviews & Ratings</h3>

      {/* Write Review */}
      <div className="mb-8 pb-8 border-b border-slate-700">
        <h4 className="text-lg font-semibold text-white mb-4">Leave a Review</h4>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {CRITERIA.map(({ key, label }) => (
            <div key={key}>
              <label className="block text-slate-400 text-sm mb-2">{label}</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRatingChange(key, star)}
                    className="text-xl transition-transform hover:scale-110 focus:outline-none"
                  >
                    {star <= ratings[key] ? "⭐" : "☆"}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <label className="block text-slate-400 text-sm mb-2">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience at this gym..."
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 resize-none"
            rows={4}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
        >
          <Send className="w-4 h-4" />
          Submit Review
        </button>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        <h4 className="text-lg font-semibold text-white">Recent Reviews</h4>
        {SAMPLE_REVIEWS.map((review) => (
          <div key={review.id} className="border-b border-slate-700 pb-6 last:border-b-0">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white font-semibold">{review.author}</p>
                  <span className="text-slate-500 text-sm">• {review.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(Math.round(review.rating))].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                  ))}
                  <span className="text-white font-bold ml-2">{review.rating}</span>
                </div>
              </div>
            </div>

            {/* Detailed Ratings Breakdown */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4 bg-slate-800/30 p-3 rounded-lg">
              {CRITERIA.map(({ key, label }) => (
                <div key={key} className="text-xs">
                  <span className="text-slate-400 block mb-1">{label}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-emerald-500/50 text-emerald-500/50" />
                    <span className="text-slate-200">{review.detailedRatings[key]}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-slate-300">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
