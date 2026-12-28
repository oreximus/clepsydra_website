import { redirect } from "next/navigation";
import { getBlogAccess } from "@/lib/blog-access";

export default async function BlogTeamLayout({ children }: { children: React.ReactNode }) {
  const access = await getBlogAccess();
  if (access.role !== "owner") redirect("/dashboard");
  return children;
}
