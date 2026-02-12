import axios from 'axios'
import toast from 'react-hot-toast'

// Mock API base URL - in production, use environment variable
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Create axios instance
const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred'
    toast.error(message)
    return Promise.reject(error)
  }
)

// Mock data storage (in-memory)
const mockData = {
  permissions: [
    { id: 1, name: 'View Users', key: 'users.view', description: 'Can view users list', createdAt: '2024-01-15' },
    { id: 2, name: 'Edit Users', key: 'users.edit', description: 'Can edit user details', createdAt: '2024-01-16' },
    { id: 3, name: 'Delete Users', key: 'users.delete', description: 'Can delete users', createdAt: '2024-01-17' },
    { id: 4, name: 'View Roles', key: 'roles.view', description: 'Can view roles list', createdAt: '2024-01-18' },
    { id: 5, name: 'Manage Roles', key: 'roles.manage', description: 'Can create and edit roles', createdAt: '2024-01-19' },
  ],
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', roleName: 'Admin', status: 'active', createdAt: '2024-01-10' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', roleName: 'Editor', status: 'active', createdAt: '2024-01-11' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', roleName: 'Viewer', status: 'inactive', createdAt: '2024-01-12' },
  ],
  roles: [
    { id: 1, name: 'Admin', description: 'Full access to all features', permissionsCount: 5, createdAt: '2024-01-05' },
    { id: 2, name: 'Editor', description: 'Can edit content', permissionsCount: 3, createdAt: '2024-01-06' },
    { id: 3, name: 'Viewer', description: 'Read-only access', permissionsCount: 2, createdAt: '2024-01-07' },
  ],
  rolePermissions: {
    1: [1, 2, 3, 4, 5], // Admin has all permissions
    2: [1, 2, 4], // Editor has view users, edit users, view roles
    3: [1, 4], // Viewer has view users, view roles
  },
}

// Helper to simulate API delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

// Mock API functions
export const mockApi = {
  // Permissions
  getPermissions: async (params = {}) => {
    await delay()
    let data = [...mockData.permissions]
    
    // Search filter
    if (params.search) {
      const search = params.search.toLowerCase()
      data = data.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.key.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search)
      )
    }
    
    // Pagination
    const page = params.page || 1
    const pageSize = params.pageSize || 10
    const start = (page - 1) * pageSize
    const end = start + pageSize
    
    return {
      data: data.slice(start, end),
      total: data.length,
      page,
      pageSize,
    }
  },
  
  createPermission: async (permission) => {
    await delay()
    const newId = Math.max(...mockData.permissions.map(p => p.id)) + 1
    const newPermission = {
      id: newId,
      ...permission,
      createdAt: new Date().toISOString().split('T')[0],
    }
    mockData.permissions.push(newPermission)
    return { data: newPermission }
  },
  
  updatePermission: async (id, permission) => {
    await delay()
    const index = mockData.permissions.findIndex(p => p.id === Number(id))
    if (index === -1) throw new Error('Permission not found')
    mockData.permissions[index] = { ...mockData.permissions[index], ...permission }
    return { data: mockData.permissions[index] }
  },
  
  deletePermission: async (id) => {
    await delay()
    const index = mockData.permissions.findIndex(p => p.id === Number(id))
    if (index === -1) throw new Error('Permission not found')
    mockData.permissions.splice(index, 1)
    return { data: { id } }
  },
  
  // Users
  getUsers: async (params = {}) => {
    await delay()
    let data = [...mockData.users]
    
    if (params.search) {
      const search = params.search.toLowerCase()
      data = data.filter(u => 
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search) ||
        u.roleName?.toLowerCase().includes(search)
      )
    }
    
    const page = params.page || 1
    const pageSize = params.pageSize || 10
    const start = (page - 1) * pageSize
    const end = start + pageSize
    
    return {
      data: data.slice(start, end),
      total: data.length,
      page,
      pageSize,
    }
  },
  
  createUser: async (user) => {
    await delay()
    const newId = Math.max(...mockData.users.map(u => u.id)) + 1
    const newUser = {
      id: newId,
      ...user,
      status: user.status || 'active',
      createdAt: new Date().toISOString().split('T')[0],
    }
    mockData.users.push(newUser)
    return { data: newUser }
  },
  
  updateUser: async (id, user) => {
    await delay()
    const index = mockData.users.findIndex(u => u.id === Number(id))
    if (index === -1) throw new Error('User not found')
    mockData.users[index] = { ...mockData.users[index], ...user }
    return { data: mockData.users[index] }
  },
  
  deleteUser: async (id) => {
    await delay()
    const index = mockData.users.findIndex(u => u.id === Number(id))
    if (index === -1) throw new Error('User not found')
    mockData.users.splice(index, 1)
    return { data: { id } }
  },
  
  // Roles
  getRoles: async (params = {}) => {
    await delay()
    let data = [...mockData.roles]
    
    if (params.search) {
      const search = params.search.toLowerCase()
      data = data.filter(r => 
        r.name.toLowerCase().includes(search) ||
        r.description?.toLowerCase().includes(search)
      )
    }
    
    const page = params.page || 1
    const pageSize = params.pageSize || 10
    const start = (page - 1) * pageSize
    const end = start + pageSize
    
    return {
      data: data.slice(start, end),
      total: data.length,
      page,
      pageSize,
    }
  },
  
  getRole: async (id) => {
    await delay()
    const role = mockData.roles.find(r => r.id === Number(id))
    if (!role) throw new Error('Role not found')
    return { data: role }
  },
  
  createRole: async (role) => {
    await delay()
    const newId = Math.max(...mockData.roles.map(r => r.id)) + 1
    const newRole = {
      id: newId,
      ...role,
      permissionsCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    }
    mockData.roles.push(newRole)
    mockData.rolePermissions[newId] = []
    return { data: newRole }
  },
  
  updateRole: async (id, role) => {
    await delay()
    const index = mockData.roles.findIndex(r => r.id === Number(id))
    if (index === -1) throw new Error('Role not found')
    mockData.roles[index] = { ...mockData.roles[index], ...role }
    return { data: mockData.roles[index] }
  },
  
  getRolePermissions: async (id) => {
    await delay()
    const permissionIds = mockData.rolePermissions[Number(id)] || []
    const permissions = mockData.permissions.filter(p => permissionIds.includes(p.id))
    return { data: permissions }
  },
  
  updateRolePermissions: async (id, permissionIds) => {
    await delay()
    mockData.rolePermissions[Number(id)] = permissionIds
    const role = mockData.roles.find(r => r.id === Number(id))
    if (role) {
      role.permissionsCount = permissionIds.length
    }
    return { data: { id, permissionIds } }
  },
  
  deleteRole: async (id) => {
    await delay()
    const index = mockData.roles.findIndex(r => r.id === Number(id))
    if (index === -1) throw new Error('Role not found')
    mockData.roles.splice(index, 1)
    delete mockData.rolePermissions[Number(id)]
    return { data: { id } }
  },

  // Axios-compatible methods
  post: async (url, data = {}) => {
    await delay()
    // Handle different endpoints
    if (url === 'user/getAll') {
      const result = await mockApi.getUsers()
      return { data: { data: result.data } }
    }
    if (url === 'role/getAll') {
      const result = await mockApi.getRoles()
      return { data: { data: { roles: result.data } } }
    }
    if (url === 'permission/getAll') {
      const result = await mockApi.getPermissions()
      return { data: { data: result.data } }
    }
    if (url.startsWith('user/create')) {
      const result = await mockApi.createUser(data)
      return { data: result.data }
    }
    if (url.startsWith('user/update/')) {
      const id = url.split('/').pop()
      const result = await mockApi.updateUser(id, data)
      return { data: result.data }
    }
    if (url.startsWith('user/delete/')) {
      const id = url.split('/').pop()
      await mockApi.deleteUser(id)
      return { data: { id } }
    }
    if (url.startsWith('role/create')) {
      const result = await mockApi.createRole(data)
      return { data: result.data }
    }
    if (url.startsWith('role/update/')) {
      const id = url.split('/').pop()
      const result = await mockApi.updateRole(id, data)
      return { data: result.data }
    }
    if (url.startsWith('permission/create')) {
      const result = await mockApi.createPermission(data)
      return { data: result.data }
    }
    if (url.startsWith('permission/update/')) {
      const id = url.split('/').pop()
      const result = await mockApi.updatePermission(id, data)
      return { data: result.data }
    }
    if (url.startsWith('permission/delete/')) {
      const id = url.split('/').pop()
      await mockApi.deletePermission(id)
      return { data: { id } }
    }
    // Default response
    return { data: data }
  },

  get: async (url, config = {}) => {
    await delay()
    // Handle different endpoints
    if (url === 'user/getAll') {
      const result = await mockApi.getUsers()
      return { data: { data: result.data } }
    }
    if (url === 'role/getAll') {
      const result = await mockApi.getRoles()
      return { data: { data: { roles: result.data } } }
    }
    if (url === 'permission/getAll') {
      const result = await mockApi.getPermissions()
      return { data: { data: result.data } }
    }
    if (url.startsWith('role/get/')) {
      const id = url.split('/').pop()
      const result = await mockApi.getRole(id)
      return { data: result.data }
    }
    if (url.startsWith('role/permissions/')) {
      const id = url.split('/').pop()
      const result = await mockApi.getRolePermissions(id)
      return { data: result.data }
    }
    // Default response
    return { data: null }
  },

  put: async (url, data = {}) => {
    await delay()
    // Handle different endpoints
    if (url.startsWith('user/update/')) {
      const id = url.split('/').pop()
      const result = await mockApi.updateUser(id, data)
      return { data: result.data }
    }
    if (url.startsWith('role/update/')) {
      const id = url.split('/').pop()
      const result = await mockApi.updateRole(id, data)
      return { data: result.data }
    }
    if (url.startsWith('permission/update/')) {
      const id = url.split('/').pop()
      const result = await mockApi.updatePermission(id, data)
      return { data: result.data }
    }
    // Default response
    return { data: data }
  },

  delete: async (url, config = {}) => {
    await delay()
    // Handle different endpoints
    if (url.startsWith('user/delete/')) {
      const id = url.split('/').pop()
      await mockApi.deleteUser(id)
      return { data: { id } }
    }
    if (url.startsWith('role/delete/')) {
      const id = url.split('/').pop()
      await mockApi.deleteRole(id)
      return { data: { id } }
    }
    if (url.startsWith('permission/delete/')) {
      const id = url.split('/').pop()
      await mockApi.deletePermission(id)
      return { data: { id } }
    }
    // Default response
    return { data: null }
  },
}

// Use mock API if baseURL is localhost or not set
const useMock = !import.meta.env.VITE_API_URL || baseURL.includes('localhost')

export const useApi = () => {
  if (useMock) {
    return mockApi
  }
  return api
}

export default api

