import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import StudentsList from './components/StudentList.tsx'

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