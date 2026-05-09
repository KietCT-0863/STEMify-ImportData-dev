'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function ImportPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white">
                S
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">STEMify Import Tool</h1>
                <p className="text-xs text-gray-600">Import sections data</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{session.user.name}</p>
                <p className="text-xs text-gray-600">{session.user.userRole}</p>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Import Sections</h2>
          
          {/* Success Message */}
          <div className="mb-6 rounded-lg bg-green-50 p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  ✅ Authentication Successful!
                </h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>You are now logged in as <strong>{session.user.name}</strong></p>
                  <p className="mt-1">Role: <strong>{session.user.userRole}</strong></p>
                  <p className="mt-1">User ID: <strong>{session.user.userId}</strong></p>
                </div>
              </div>
            </div>
          </div>

          {/* Token Info (for debugging) */}
          <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-700">🔑 Access Token Info:</h3>
            <div className="space-y-1 text-xs text-gray-600">
              <p><strong>Token:</strong> {session.accessToken ? '✅ Available' : '❌ Not available'}</p>
              <p><strong>Expires:</strong> {session.exp ? new Date(session.exp * 1000).toLocaleString() : 'N/A'}</p>
              <p className="mt-2 text-xs text-gray-500">
                This token will be used to authenticate API requests to the backend.
              </p>
            </div>
          </div>

          {/* Coming Soon */}
          <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
              <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">Import Feature Coming Soon</h3>
            <p className="text-sm text-gray-600">
              The file upload and import functionality will be implemented in the next phase.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              For now, you can verify that authentication is working correctly.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
