import React, { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

const Layout = () => {
  const [sidebar, setSidebar] = useState(true)
  const location = useLocation()

  const toggleSidebar = () => {
    setSidebar(!sidebar)
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 flex">
      <div className="fixed left-0 top-0 h-screen z-30">
        <Sidebar sidebar={sidebar} toggleSidebar={toggleSidebar} />
      </div>
      <div className={`flex flex-1 flex-col min-w-0 transition-all duration-300 ${sidebar ? 'ml-60' : 'ml-16'}`}>
        <Header 
          toggleSidebar={toggleSidebar}
          currentPage={location.pathname}
        />
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout

