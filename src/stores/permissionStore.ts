import { reactive } from "vue";

export interface PermissionState {
  permissions: string[];
}

export const permissionState = reactive<PermissionState>({
  permissions: [],
});

/**
 * Set permissions from API response
 */
export function setPermissions(permissionList: string[]) {
  permissionState.permissions = permissionList;
}
