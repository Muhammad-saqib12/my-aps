import React from 'react'
import Layout from '../components/Layout'
import PermissionsList from '../pages/Permissions'
import UsersPage from '../pages/Users/index'
import RolesList from '../pages/Roles'

const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <UsersPage /> },
      { path: 'permissions', element: <PermissionsList /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'roles', element: <RolesList /> },
    ],
  },
]

export default routes

