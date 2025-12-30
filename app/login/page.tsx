
"use client"

import type React from "react"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { MapPin, Mail, Lock, User, ArrowRight, ShieldCheck } from "lucide-react"

export default function LoginPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const userType = (searchParams.get("type") as "user" | "manager") || "user"
  const isSignup = searchParams.get("mode") === "signup"

  const [step, setStep] = useState<"credentials" | "otp">("credentials")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [otp, setOtp] = useState("")
  const [generatedOtp, setGeneratedOtp] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Simulate API call to validate credentials and send OTP
    setTimeout(() => {
      // Mock OTP generation
      const code = Math.floor(100000 + Math.random() * 900000).toString()
      setGeneratedOtp(code)
      console.log(`🔐 OTP CODE FOR ${email}: ${code}`)

      setLoading(false)
      setStep("otp")
    }, 1000)
  }

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Simulate OTP validation
    setTimeout(() => {
      if (otp === generatedOtp || otp === "123456") { // Backdoor for testing
        // Set authentication in localStorage
        localStorage.setItem("isAuthenticated", "true")

        if (email.startsWith("admin@")) {
          router.push("/dashboard/admin")
        } else if (userType === "user") {
          router.push("/explore")
        } else {
          router.push("/dashboard/manager")
        }
      } else {
        setError("Code incorrect. Veuillez vérifier vos emails (ou la console).")
        setLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 mb-8 cursor-pointer justify-center">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">DZ-Fit</span>
          </div>
        </Link>

        {/* Card */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 mb-6">
          <h1 className="text-2xl font-bold text-white mb-2 text-center">
            {step === "otp" ? "Vérification Email" : (isSignup ? "Créer un compte" : "Connexion")}
          </h1>
          <p className="text-slate-400 mb-6 text-center">
            {step === "otp"
              ? `Un code a été envoyé à ${email}`
              : (userType === "user" ? "Espace Membre" : "Espace Gérant")
            }
          </p>

          {step === "credentials" ? (
            <form onSubmit={handleCredentialsSubmit} className="space-y-4">
              {isSignup && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Nom complet</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                    placeholder="vous@exemple.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? "Envoi en cours..." : "Continuer"}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Code de vérification</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 tracking-widest text-center text-lg"
                    placeholder="123456"
                    maxLength={6}
                    required
                  />
                </div>
                {error && <p className="text-red-400 text-sm mt-2 text-center">{error}</p>}
                <p className="text-xs text-slate-500 mt-2 text-center">
                  (Pour la démo, regardez la console du navigateur F12)
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? "Vérification..." : "Vérifier & Se connecter"}
              </button>

              <button
                type="button"
                onClick={() => setStep("credentials")}
                className="w-full text-slate-400 hover:text-white text-sm mt-2"
              >
                Retour
              </button>
            </form>
          )}

          <div className="mt-6 text-center text-sm text-slate-400">
            {step === "credentials" && (
              isSignup ? (
                <>
                  Déjà un compte ?{" "}
                  <Link href={`/login?type=${userType}`} className="text-emerald-500 hover:text-emerald-400 font-medium">
                    Se connecter
                  </Link>
                </>
              ) : (
                <>
                  Pas de compte ?{" "}
                  <Link
                    href={`/login?type=${userType}&mode=signup`}
                    className="text-emerald-500 hover:text-emerald-400 font-medium"
                  >
                    Créer un compte
                  </Link>
                </>
              )
            )}
          </div>
        </div>

        <div className="text-center text-sm text-slate-400">
          <p>
            Vous n'êtes pas {userType === "user" ? "membre" : "gérant"} ?{" "}
            <Link
              href={`/login?type=${userType === "user" ? "manager" : "user"}`}
              className="text-emerald-500 hover:text-emerald-400 font-medium"
            >
              Changer de type de compte
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
