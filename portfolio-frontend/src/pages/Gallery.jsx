import React, { useState } from 'react';
import './Gallery.css'; // Ensure the CSS file is correctly imported
import image1 from '../images/image1.jpg';
import image2 from '../images/image2.jpg';
import image3 from '../images/image3.jpg';
import image4 from '../images/image4.jpg';
import image5 from '../images/image5.jpg';

const Gallery = () => {
  const images = [image1, image2, image3, image4, image5];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to go to the next set of slides
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % (images.length - 3));
  };

  // Function to go to the previous set of slides
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 4 : prevIndex - 1
    );
  };

  // Get the subset of images to display
  const visibleImages = images.slice(currentIndex, currentIndex + 4);



  return (
    <div className="gallery-slider">
      <h2>Gall<span className='ery'>ery</span></h2>
      <div className="slider-container">
        <button className="slider-button prev" onClick={prevSlide}>
          &#10094;
        </button>
        <div className="slider">
          {visibleImages.map((image, index) => (
            <div
              key={index}
              className="slide"
              style={{ backgroundImage: `url(${image})` }}
            ></div>
          ))}
        </div>
        <button className="slider-button next" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default Gallery;