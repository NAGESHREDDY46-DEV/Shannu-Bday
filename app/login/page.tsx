"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"

// Fixed credentials
const VALID_USERNAME = "shanmukha"
const VALID_PASSWORD = "happybirthday"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async () => {
    setError("")
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      router.push("/dashboard")
    } else {
      setError("Invalid credentials")
      setPassword("")
    }

    setIsLoading(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleLogin()
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-4 sm:p-6">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-100 to-transparent rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-rose-100 to-transparent rounded-full blur-3xl opacity-30" />
      </div>

      {/* Main container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Top accent line */}
        <div className="h-1 w-16 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full mb-8 sm:mb-12" />

        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-4xl sm:text-5xl font-serif text-gray-800 mb-2 leading-tight">
            Welcome back
          </h1>
          <p className="text-gray-500 text-sm sm:text-base font-light">
            Enter your credentials to reveal your birthday surprise
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100/50">
          {/* Form */}
          <div className="space-y-5 sm:space-y-6">
            {/* Username field */}
            <div className="relative">
              <label htmlFor="username" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                placeholder="shanmukha"
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-1 focus:ring-amber-100 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Password field */}
            <div className="relative">
              <label htmlFor="password" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                placeholder="••••••••••"
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:border-rose-400 focus:bg-white focus:ring-1 focus:ring-rose-100 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 p-3 sm:p-4 bg-rose-50 border border-rose-200 rounded-xl">
                <div className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                <p className="text-xs sm:text-sm text-rose-700">{error}</p>
              </div>
            )}

            {/* Login button */}
            <button
              onClick={handleLogin}
              disabled={isLoading || !username || !password}
              className="w-full mt-2 sm:mt-4 group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-rose-400 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
              <div className="relative flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-gradient-to-r from-amber-400 to-rose-400 text-white font-semibold text-sm sm:text-base rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-amber-200/50 group-hover:gap-3">
                {isLoading ? (
                  <>
                    <span className="animate-spin">◌</span>
                    <span className="hidden sm:inline">Unlocking...</span>
                  </>
                ) : (
                  <>
                    <span>Enter</span>
                    <ArrowRight size={18} className="transition-transform" />
                  </>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-xs text-gray-500 mt-6 sm:mt-8">
          🎁 Your special day awaits
        </p>
      </div>
    </div>
  )
}
