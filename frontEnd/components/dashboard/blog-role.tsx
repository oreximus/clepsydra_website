"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { BlogRole } from "@/lib/blog-roles";

const BlogRoleContext = createContext<BlogRole>("writer");

export function BlogRoleProvider({ role, children }: { role: BlogRole; children: ReactNode }) {
  return <BlogRoleContext.Provider value={role}>{children}</BlogRoleContext.Provider>;
}

export function useBlogRole() {
  return useContext(BlogRoleContext);
}
