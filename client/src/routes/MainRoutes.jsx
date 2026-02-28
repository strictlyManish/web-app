import { Route, Routes } from 'react-router-dom'
import Profile from "../pages/Profile";
import Home from '../pages/Home';


function MainRoutes() {
  return (
    <Routes>
      <Route path='/'  element={<Home/>} />
      <Route path='/profile'  element={<Profile/>} />
    </Routes>
  )
}

export default MainRoutes