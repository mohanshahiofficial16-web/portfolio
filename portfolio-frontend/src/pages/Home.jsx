import React from 'react';
import './Home.css';
import { FaGithub, FaLinkedin, FaTwitter, FaPen } from 'react-icons/fa'; // Combined icon imports
import Boy from '../images/hm boy.png';
import Quick from '../pages/Quick.jsx';
import Gallery from './Gallery.jsx';
import Footer from '../components/Footer.jsx';

function Home() {
  return (
    <div className='main'>
      <div className="Home-section">
        {/* Left Section */}
        <div className="left">
          <h1 className="welcome">
            Welcome to <span className="port">My Portfolio</span>
          </h1>
          <span className="cursor-icon"></span>
          <FaPen className="pen-icon" /> {/* Added a class for styling if needed */}
          <p>
            Hi, I'm Mohan, a passionate developer with expertise in building modern web applications.
          </p>

        </div>

        {/* Right Section */}
        <div className="right">
          <div className="imgcont">
            <img src={Boy} alt="Mohan - Web Developer" /> {/* Added alt text */}
          </div>
        </div>


      </div>

      <div className='second-section'>
        <Quick />
      </div>
      <div className='Galley-section'>
        <Gallery/>
      </div>
      
    </div>

  );
}

export default Home;