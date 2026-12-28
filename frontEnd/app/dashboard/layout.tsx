import type { Metadata } from "next";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { redirect } from "next/navigation";
import { getBlogAccess } from "@/lib/blog-access";
import { BlogRoleProvider } from "@/components/dashboard/blog-role";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const access = await getBlogAccess();
  if (access.status === 401) redirect("/auth/login");
  if (!access.role) redirect("/blog");

  return (
    <BlogRoleProvider role={access.role}>
      <div className="flex min-h-screen flex-col bg-surface-off md:flex-row">
        <DashboardSidebar owner={access.role === "owner"} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </BlogRoleProvider>
  );
}
