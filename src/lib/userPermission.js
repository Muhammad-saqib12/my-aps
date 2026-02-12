// Simple permission checking helpers

export const hasPermission = (userPermissions, permissionKey) => {
  if (!userPermissions || !Array.isArray(userPermissions)) {
    return false
  }
  return userPermissions.includes(permissionKey)
}

export const hasAnyPermission = (userPermissions, permissionKeys) => {
  if (!userPermissions || !Array.isArray(userPermissions)) {
    return false
  }
  return permissionKeys.some(key => userPermissions.includes(key))
}

export const hasAllPermissions = (userPermissions, permissionKeys) => {
  if (!userPermissions || !Array.isArray(userPermissions)) {
    return false
  }
  return permissionKeys.every(key => userPermissions.includes(key))
}

// Get user permissions from localStorage or context
export const getUserPermissions = () => {
  const stored = localStorage.getItem('userPermissions')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  }
  return []
}

// Hook for using permissions in components
const usePermissions = () => {
  const userPermissions = getUserPermissions()
  
  const checkPermission = (permissionKey) => {
    return hasPermission(userPermissions, permissionKey)
  }
  
  return {
    hasPermission: checkPermission,
    hasAnyPermission: (permissionKeys) => hasAnyPermission(userPermissions, permissionKeys),
    hasAllPermissions: (permissionKeys) => hasAllPermissions(userPermissions, permissionKeys),
    userPermissions
  }
}

export default usePermissions

