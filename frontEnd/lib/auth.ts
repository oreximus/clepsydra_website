import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { isBlogTeamRole } from "./blog-roles";
import { initUsersTable, findUserByEmail } from "./db";

// Vercel env can leave NEXTAUTH_URL on localhost; pin the deployed origin explicitly.
if (
  process.env.VERCEL === "1" &&
  (!process.env.NEXTAUTH_URL ||
    /localhost|127\.0\.0\.1/.test(process.env.NEXTAUTH_URL))
) {
  process.env.NEXTAUTH_URL =
    process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://www.clepsydratechnologies.com";
}

// The existing publisher account in the Clepsydra users table.
export function isBlogOwner(user: { id?: string | number; email?: string | null } | null | undefined) {
  return String(user?.id) === "5" && user?.email === "namannamdev1@gmail.com";
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        await initUsersTable();
        const user = await findUserByEmail(credentials.email.trim().toLowerCase());
        if (!user || (!isBlogOwner(user) && !isBlogTeamRole(user.blog_role))) return null;

        const valid = await bcrypt.compare(
          credentials.password,
          (user as any).password,
        );
        if (!valid) return null;

        return {
          id: String((user as any).id),
          name: (user as any).name,
          email: (user as any).email,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};
