import { Outlet } from "react-router"
import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"


const RootLayout = () => {
  return (
        <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default RootLayout
