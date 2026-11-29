export const ROLES = ["admin", "doctor", "editor", "receptionist"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  admin: ["*"],
  doctor: [
    "appointments:read",
    "appointments:update",
    "doctors:read",
    "doctors:update_self",
    "blogs:read",
    "media:read",
  ],
  editor: [
    "blogs:*",
    "services:*",
    "technology:*",
    "doctors:read",
    "gallery:*",
    "media:*",
    "testimonials:*",
    "faqs:*",
    "pages:*",
    "settings:*",
    "before-after:*",
  ],
  receptionist: [
    "appointments:*",
    "contacts:*",
    "doctors:read",
    "services:read",
    "technology:read",
    "media:read",
  ],
};

export function hasPermission(role: Role, permission: string) {
  const perms = ROLE_PERMISSIONS[role] ?? [];
  if (perms.includes("*")) return true;
  if (perms.includes(permission)) return true;
  const [resource] = permission.split(":");
  return perms.includes(`${resource}:*`);
}
