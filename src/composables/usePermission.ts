import { permissionState } from "../stores/permissionStore";

/**
 * Composable for checking user permissions
 */
export function usePermission() {
  /**
   * Check if user has a specific permission
   */
  const can = (permissionName: string): boolean => {
    return permissionState.permissions.includes(permissionName);
  };

  /**
   * Check if user has at least one permission from list
   */
  const canAny = (permissionList: string[]): boolean => {
    return permissionList.some(permission =>
      permissionState.permissions.includes(permission)
    );
  };

  /**
   * Check if user has all permissions from list
   */
  const canAll = (permissionList: string[]): boolean => {
    return permissionList.every(permission =>
      permissionState.permissions.includes(permission)
    );
  };

  return {
    can,
    canAny,
    canAll,
  };
}
