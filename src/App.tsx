import './App.css'
import StudentsList from './components/StudentList.tsx'
import Footer from './components/ui/Footer.tsx'
import Navbar from './components/ui/Navbar.tsx'

function App() {
  return (
    <div>
      <Navbar />
      <StudentsList />
      <Footer />
    </div>
  )
}

export default App