import { SYSTEM_ROLE_SLUGS, type SystemRoleSlug } from "@repo/shared";

import type { TFunction } from "i18next";
import type { RoleOption } from "~/api/queries/admin/useRoles";

const SYSTEM_ROLE_TRANSLATION_KEYS = {
  [SYSTEM_ROLE_SLUGS.ADMIN]: "common.roles.admin",
  [SYSTEM_ROLE_SLUGS.STUDENT]: "common.roles.student",
  [SYSTEM_ROLE_SLUGS.CONTENT_CREATOR]: "common.roles.contentCreator",
  [SYSTEM_ROLE_SLUGS.TRAINER]: "common.roles.trainer",
  [SYSTEM_ROLE_SLUGS.GROUP_MANAGER]: "common.roles.groupManager",
  [SYSTEM_ROLE_SLUGS.REVIEWER]: "common.roles.reviewer",
} as const satisfies Record<SystemRoleSlug, string>;

export const getRoleLabel = (roleSlug: string, t: TFunction, roles?: RoleOption[]): string => {
  const role = roles?.find((item) => item.slug === roleSlug);

  // A user's existing system roles can be absent from the list of assignable roles.
  if (role?.isSystem !== false && Object.hasOwn(SYSTEM_ROLE_TRANSLATION_KEYS, roleSlug)) {
    return t(SYSTEM_ROLE_TRANSLATION_KEYS[roleSlug as SystemRoleSlug]);
  }

  return role?.name || roleSlug;
};
