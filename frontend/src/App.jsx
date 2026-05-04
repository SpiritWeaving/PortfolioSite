import { useState } from 'react'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
        <Header />
        <main>
            <Routes>
                <Route path='/' element = {<Home />} />
                <Route path='/contact' element = {<Contact />} />
                <Route path='/projects' element = {<Projects />} />
                <Route path='/projects/:id' element = {<ProjectDetail />} />
            </Routes>
        </main>
        <Footer />
    </BrowserRouter>
  )
}

export default App
