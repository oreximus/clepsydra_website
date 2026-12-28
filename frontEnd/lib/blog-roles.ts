export const blogTeamRoles = ["writer", "publisher"] as const;
export type BlogTeamRole = (typeof blogTeamRoles)[number];
export type BlogRole = "owner" | BlogTeamRole;

export function isBlogTeamRole(value: unknown): value is BlogTeamRole {
  return value === "writer" || value === "publisher";
}

export function canPublish(role: BlogRole) {
  return role === "owner" || role === "publisher";
}

export function canManagePost(role: BlogRole, userId: number, authorId: number) {
  return role === "owner" || userId === authorId;
}
