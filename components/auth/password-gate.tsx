'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, Eye, EyeOff } from 'lucide-react'
import Image from 'next/image'

interface PasswordGateProps {
  children: React.ReactNode
}

export default function PasswordGate({ children }: PasswordGateProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Check if already authenticated on mount
  useEffect(() => {
    const authStatus = sessionStorage.getItem('infor-ai-authenticated')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      })

      if (response.ok) {
        setIsAuthenticated(true)
        sessionStorage.setItem('infor-ai-authenticated', 'true')
        setPassword('')
      } else {
        setError('Invalid password. Please try again.')
        setPassword('')
      }
    } catch (error) {
      setError('Authentication failed. Please try again.')
      setPassword('')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit(e as any)
    }
  }

  if (isAuthenticated) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-infor-white via-infor-light-gray/20 to-infor-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-infor-light-gray">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-6">
            <Image 
              src="/logo.png" 
              alt="INFOR-AI Logo" 
              width={150} 
              height={50} 
              className="h-12 w-auto object-contain" 
            />
          </div>
          <CardTitle className="text-2xl font-bold text-infor-navy font-infor">
            Access Protected Demo
          </CardTitle>
          <p className="text-infor-gray font-infor mt-2">
            Enter the access password to continue to the INFOR-AI platform
          </p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-infor-navy font-infor">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter access password"
                  className="pr-10 h-12 text-lg"
                  disabled={isLoading}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-infor-gray hover:text-infor-navy transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 font-infor">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 text-lg bg-infor-gradient hover:bg-infor-dark-blue text-white font-infor"
              disabled={isLoading || !password.trim()}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Verifying...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Access Platform
                </div>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-infor-light-gray">
            <div className="text-center">
              <p className="text-xs text-infor-gray font-infor">
                INFOR-AI Demo Platform • Secure Access Required
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
