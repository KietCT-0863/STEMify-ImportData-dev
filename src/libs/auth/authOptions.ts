import { jwtDecode } from 'jwt-decode'
import type { NextAuthOptions } from 'next-auth'
import type { OAuthConfig } from 'next-auth/providers/oauth'
import NextAuth, { type Profile } from 'next-auth'
import { env } from '@/libs/env'

interface OIDCProfile extends Profile {
  sub: string
  name?: string
  email?: string
  username?: string
  userId?: string
  'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'?: string
}

const oidcProvider: OAuthConfig<OIDCProfile> = {
  id: 'oidc',
  name: 'OpenID Connect',
  type: 'oauth',
  version: '2.0',
  clientId: env.CLIENT_ID,
  idToken: true,
  issuer: env.IDENTITY_SERVER_URL,
  wellKnown: `${env.IDENTITY_SERVER_URL}/.well-known/openid-configuration`,
  authorization: {
    url: `${env.IDENTITY_SERVER_URL}/connect/authorize`,
    params: {
      scope: env.SCOPES,
      prompt: 'login'
    }
  },
  token: {
    url: `${env.IDENTITY_SERVER_URL}/connect/token`,
    params: {
      grant_type: 'authorization_code'
    }
  },
  userinfo: `${env.IDENTITY_SERVER_URL}/connect/userinfo`,
  client: {
    token_endpoint_auth_method: 'none'
  },
  checks: ['pkce', 'state'],
  profile(profile: OIDCProfile) {
    return {
      id: profile.sub ?? 'unknown-id',
      name: profile.name ?? 'Unnamed',
      email: profile.email ?? 'no-email@example.com',
      role: profile['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ?? 'guest',
      username: profile.username ?? 'unknown',
      userId: profile.userId ?? 'unknown'
    }
  }
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt'
  },
  providers: [oidcProvider],
  secret: process.env.AUTH_SECRET,
  callbacks: {
    async signIn({ account }) {
      console.log('✅ SignIn callback', { account })
      return true
    },
    async jwt({ token, account, profile }) {
      if (account?.access_token) {
        token.accessToken = account.access_token
        token.idToken = account.id_token

        try {
          const decoded: any = jwtDecode(account.access_token)
          
          token.role = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || 
                      decoded['role'] || 
                      'guest'

          token.name = decoded['name'] ||
            decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/name'] ||
            token.name ||
            'Unnamed'

          token.email = decoded['email'] ||
            decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/emailaddress'] ||
            token.email ||
            'no-email@example.com'

          token.username = decoded['preferred_username'] ||
            decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/name'] ||
            decoded['name'] ||
            token.username ||
            'unknown'

          token.sub = decoded['sub'] ?? token.sub ?? 'unknown'

          console.log('✅ JWT decoded:', {
            role: token.role,
            name: token.name,
            email: token.email
          })
        } catch (error) {
          console.error('❌ JWT decode error:', error)
          const oidcRole = (profile as OIDCProfile)?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
          token.role = (profile as any)?.role || oidcRole || 'guest'
        }
      }

      return token
    },
    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken as string
        session.user.userRole = token.role as string
        session.user.userName = (token.username || token.name || 'unknown') as string
        session.user.userId = token.sub as string
        session.exp = token.exp as number

        session.user.name = (token.name || session.user.name || 'Unnamed') as string
        session.user.email = (token.email || session.user.email || 'no-email@example.com') as string
      }
      return session
    }
  },
  pages: {
    signIn: '/',
  }
}

const { auth, signIn } = NextAuth(authOptions)
export { auth, signIn }
