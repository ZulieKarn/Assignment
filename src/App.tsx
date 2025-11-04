import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './component/Home'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './component/LoginPage'
import Dashboard from './component/Dashboard'
import Chartpage from './component/Chartpage'
import UserTable from './component/UserTable'
import ProfilePage from './component/ProfilePage'
function App() {

  return (
    <div className='w-full'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/userTable" element={<UserTable />} />
          <Route path="/chartPage" element={<Chartpage />} />
           <Route path="/profile" element={<ProfilePage />} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App
