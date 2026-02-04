import react from "react"
import { Routes,Route } from "react-router-dom"
import './App.css'
import Signuppage from "./pages/Signuppage"
import Loginpage from "./pages/Loginpage"
import Dashboardpage from "./pages/Dashboardpage"

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Signuppage/>}/>
        <Route path="/login" element={<Loginpage/>}/>
        <Route path="/dashboard" element={<Dashboardpage/>}/>

      </Routes>
    </>
  )
}

export default App
