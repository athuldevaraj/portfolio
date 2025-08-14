import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

// Simple components for each page
function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800">Hello, I am Athul Devaraj M</h1>
      <p className="text-gray-600 mt-4">This is the home page.</p>
    </div>
  );
}

function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800">About Me</h1>
      <p className="text-gray-600 mt-4">This is the about page.</p>
    </div>
  );
}

function Projects() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800">My Projects</h1>
      <p className="text-gray-600 mt-4">This is the projects page.</p>
    </div>
  );
}

function Education() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800">Education</h1>
      <p className="text-gray-600 mt-4">This is the education page.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800">Contact Me</h1>
      <p className="text-gray-600 mt-4">This is the contact page.</p>
    </div>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        {/* Portfolio Navbar */}
        <nav className=" bg-gray-900 text-white shadow-lg m-3">
          <div className="container mx-auto px-4">
            <div className="py-4">
              {/* Navigation Links */}
              <div className="hidden md:flex justify-around space-x-5">
                <Link 
                  to="/" 
                  className="hover:text-gray-300 transition-colors duration-200 border-b-2 border-transparent hover:border-gray-300 "
                >
                  Home
                </Link>
                <Link 
                  to="/about" 
                  className="hover:text-gray-300 transition-colors duration-200 border-b-2 border-transparent hover:border-gray-300"
                >
                  About
                </Link>
                <Link 
                  to="/projects" 
                  className="hover:text-gray-300 transition-colors duration-200 border-b-2 border-transparent hover:border-gray-300"
                >
                  Projects
                </Link>
                <Link 
                  to="/education" 
                  className="hover:text-gray-300 transition-colors duration-200 border-b-2 border-transparent hover:border-gray-300"
                >
                  Education
                </Link>
                <Link 
                  to="/contact" 
                  className="hover:text-gray-300 transition-colors duration-200 border-b-2 border-transparent hover:border-gray-300"
                >
                  Contact
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button className="text-white hover:text-gray-300 focus:outline-none focus:text-gray-300">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App