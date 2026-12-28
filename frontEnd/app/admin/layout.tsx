import type { Metadata } from "next";
import { AuthSessionProvider } from "@/components/session-provider";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions, isBlogOwner } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/login");
  if (!isBlogOwner(session.user)) redirect("/blog");

  return (
    <AuthSessionProvider>
      {children}
    </AuthSessionProvider>
  );
}
