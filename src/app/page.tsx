'use client'

import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/import')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="rounded-2xl bg-white p-8 shadow-xl">
          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-2xl font-bold text-white">
              S
            </div>
            <h1 className="text-2xl font-bold text-gray-900">STEMify</h1>
            <p className="text-sm text-gray-600">Import Data Tool</p>
          </div>

          {/* Welcome Text */}
          <div className="mb-6 text-center">
            <h2 className="text-xl font-semibold text-gray-800">Welcome Back</h2>
            <p className="mt-2 text-sm text-gray-600">
              Sign in to import sections data
            </p>
          </div>

          {/* Login Button */}
          <button
            onClick={() => signIn('oidc', { callbackUrl: '/import', prompt: 'login' })}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 font-semibold text-white transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg"
          >
            Sign In with STEMify
          </button>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-xs text-gray-500">Secure OAuth 2.0 Authentication</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Info */}
          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-xs text-gray-700">
              <span className="font-semibold">🔒 Secure Login:</span> This app uses the same authentication system as the main STEMify platform.
            </p>
          </div>

          {/* Test Accounts */}
          <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <p className="mb-2 text-xs font-semibold text-gray-700">TEST ACCOUNTS:</p>
            <div className="space-y-1 text-xs text-gray-600">
              <p><strong>Admin:</strong> admin@stemify.com / Admin123!</p>
              <p><strong>Staff:</strong> staff@stemify.com / Staff123!</p>
              <p><strong>Member:</strong> member1@stemify.com / Member123!</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-600">
          <p>© 2024 STEMify. All rights reserved.</p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="rounded-full bg-green-100 px-2 py-1 text-green-700">OAuth 2.1</span>
            <span className="rounded-full bg-blue-100 px-2 py-1 text-blue-700">🛡️ PKCE</span>
            <span className="rounded-full bg-purple-100 px-2 py-1 text-purple-700">✓ Secure</span>
          </div>
        </div>
      </div>
    </div>
  )
}
