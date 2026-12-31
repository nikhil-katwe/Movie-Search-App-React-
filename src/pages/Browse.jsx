import NavBar from "../components/Navbar.jsx"
import { Outlet } from "react-router-dom";

export default function Browse(){
  return (
    <div className = "browse-page">
      <NavBar />
      <Outlet />
      
    </div>
  )
}