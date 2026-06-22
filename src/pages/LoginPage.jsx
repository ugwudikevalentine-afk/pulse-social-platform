import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Mail, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { APP_NAME, APP_TAGLINE } from '../utils/constants'
import { MOCK_CURRENT_USER } from '../data/mockUsers'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      login(MOCK_CURRENT_USER)
      setIsLoading(false)
      navigate('/feed')
    }, 800)
  }

  const handleDemoLogin = () => {
    setIsLoading(true)
    setTimeout(() => {
      login(MOCK_CURRENT_USER)
      setIsLoading(false)
      navigate('/feed')
    }, 500)
  }

  return (
    <div className="min-h-screen bg-surface-base flex">

      {/* LEFT SIDE — Branding */}
      <div className="hidden lg:flex flex-col justify-between
                      w-1/2 p-12 bg-surface-card border-r border-surface-border
                      relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full
                        bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full
                        bg-accent-pink/10 blur-3xl" />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-11 h-11 logo-gradient rounded-xl flex items-center
                          justify-center shadow-glow">
            <Zap className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-heading font-bold gradient-text">{APP_NAME}</span>
        </div>

        {/* Hero text */}
        <div className="relative z-10">
          <h1 className="text-display font-bold text-text-primary mb-4 leading-tight">
            Where creators
            <br />
            <span className="gradient-text">connect and grow</span>
          </h1>
          <p className="text-body-lg text-text-secondary leading-relaxed max-w-sm">
            Join thousands of creators sharing ideas, building in public,
            and growing together.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 mt-10">
            {[
              { value: '124K+', label: 'Creators' },
              { value: '2.4M+', label: 'Posts' },
              { value: '18M+', label: 'Engagements' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="text-heading font-bold gradient-text">
                  {value}
                </span>
                <span className="text-body-sm text-text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-caption text-text-muted relative z-10">
          © 2024 {APP_NAME} · {APP_TAGLINE}
        </p>
      </div>

      {/* RIGHT SIDE — Login form */}
      <div className="flex-1 flex flex-col items-center justify-center
                      px-6 py-12 relative">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2.5 mb-10">
          <div className="w-9 h-9 logo-gradient rounded-xl flex items-center
                          justify-center shadow-glow">
            <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-heading font-bold gradient-text">{APP_NAME}</span>
        </div>

        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-heading font-bold text-text-primary mb-2">
              Welcome back
            </h2>
            <p className="text-body-sm text-text-secondary">
              Sign in to your {APP_NAME} account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-body-sm font-medium text-text-secondary">
                Email
              </label>
              <div className="flex items-center gap-2.5 bg-surface-elevated
                              border border-surface-border rounded-xl px-3.5 py-3
                              focus-within:border-primary/50 transition-colors duration-200">
                <Mail className="w-4 h-4 text-text-muted shrink-0" strokeWidth={1.75} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-transparent text-body text-text-primary
                             placeholder:text-text-muted outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-body-sm font-medium text-text-secondary">
                Password
              </label>
              <div className="flex items-center gap-2.5 bg-surface-elevated
                              border border-surface-border rounded-xl px-3.5 py-3
                              focus-within:border-primary/50 transition-colors duration-200">
                <Lock className="w-4 h-4 text-text-muted shrink-0" strokeWidth={1.75} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent text-body text-text-primary
                             placeholder:text-text-muted outline-none"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2
                         py-3 bg-primary hover:bg-primary-dark text-white
                         font-semibold rounded-xl transition-all duration-200
                         shadow-hover hover:shadow-glow
                         hover:scale-[1.02] active:scale-[0.98]
                         disabled:opacity-50 disabled:cursor-not-allowed
                         disabled:hover:scale-100 mt-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30
                                border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-surface-border" />
            <span className="text-caption text-text-muted">or</span>
            <div className="flex-1 h-px bg-surface-border" />
          </div>

          {/* Demo login */}
          <button
            onClick={handleDemoLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2
                       py-3 bg-surface-elevated hover:bg-surface-border
                       text-text-primary font-semibold rounded-xl
                       border border-surface-border
                       transition-all duration-200
                       hover:scale-[1.02] active:scale-[0.98]
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Zap className="w-4 h-4 text-primary" strokeWidth={2} />
            <span>Continue with Demo Account</span>
          </button>

          {/* Sign up link */}
          <p className="text-center text-body-sm text-text-muted mt-6">
            Don't have an account?{' '}
            <button
              onClick={handleDemoLogin}
              className="text-primary hover:text-primary-light font-medium
                         transition-colors duration-200"
            >
              Sign up free
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage