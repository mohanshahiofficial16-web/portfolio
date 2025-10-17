import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Poems from './pages/Poem';
import Navbar from './components/NavBar';
import Footer from './components/Footer';
import Contact from './pages/Contact.jsx';
import Project from './pages/Project.jsx';
import Addpoem from './pages/Addpeom.jsx';

function App() {
    return (
        <Router>
            {/* Navbar is placed at the top */}
            <Navbar />
            
            {/* Main content area where the page components will render */}
            <div className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />  {/* Home page route */}
                    <Route path="/poems" element={<Poems />} />  {/* Poems page route */}
                    <Route path="/contact" element={<Contact />} />  {/* Contact page route */}
                    <Route path="/project" element={<Project />} /> 
                    <Route path="/addpoem" element={<Addpoem />} />
                   
                </Routes>
            </div>
            
           <Footer />
          
        </Router>
    );
}

export default App;