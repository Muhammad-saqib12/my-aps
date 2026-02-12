import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import routes from './routes'

function renderRoutes(routeConfigs) {
  return routeConfigs.map((route, index) => {
    const { path, element, children, index: isIndex } = route

    if (isIndex) {
      return <Route key={index} index element={element} />
    }

    return (
      <Route key={path || index} path={path} element={element}>
        {children && renderRoutes(children)}
      </Route>
    )
  })
}

const AppRouter = () => {
  return (
    <Routes>
      {renderRoutes(routes)}
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  )
}

export default AppRouter


