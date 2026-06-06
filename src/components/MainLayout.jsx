import { Outlet } from "react-router-dom";
import Navbar from './Navbar'
import Footer from './Footer'

export default function MainLayout() {
    return (
        <div className="app-container">
            {/* 3 sections defined here */}
            <Navbar/>
            <main className="page-content">
              <Outlet/>  {/* All pages will be output here upon clicked by user */}
            </main>
            <Footer/>
        </div>
    )
}