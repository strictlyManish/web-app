import React from 'react'
import Navbar from './components/Navbar'
import MainRoutes from "./routes/MainRoutes";

function App() {
  return (
    <div className='bg-[#0c1216] text-gray-100'>
      <Navbar/>
      <MainRoutes/>
    </div>
  )
}

export default App