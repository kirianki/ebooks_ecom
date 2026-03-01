import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import prisma from "@/lib/prisma"

export const dynamic = 'force-dynamic'

export const authOptions: any = {
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email }
                })

                if (!user) return null

                // In a real app, use bcrypt to compare passwords
                if (user.password !== credentials.password) return null

                return user
            }
        })
    ],
    callbacks: {
        async session({ session, token }: any) {
            if (token?.role) {
                session.user.role = token.role
            }
            if (token?.sub) {
                session.user.id = token.sub
            }
            return session
        },
        async jwt({ token, user }: any) {
            if (user) {
                token.role = user.role
            }
            return token
        }
    },
    session: {
        strategy: "jwt"
    },
    pages: {
        signIn: '/auth/signin',
    }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
