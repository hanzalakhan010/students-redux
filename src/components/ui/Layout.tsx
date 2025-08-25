
import { Outlet } from 'react-router';
import Footer from '../ui/Footer.tsx'
import Navbar from '../ui/Navbar.tsx'

function Layout() {
    return (
        <div>
            <Navbar />
            {/* <StudentsList /> */}
            <Outlet />
            <Footer />
        </div>
    )
}

export default Layout;