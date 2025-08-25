// src/components/Carousel.js
import React, { useState, useEffect } from 'react';
import c1 from '../assets/aclient.png';
import c2 from '../assets/samsung.PNG';
import c3 from '../assets/bienvenu.png';
import c4 from '../assets/samsungP.jpg';
import useWindowsize from '../hooks/useWindowsize';

const Carousel = () => {
  const screenWidth = useWindowsize().width;
  const [images, setImages] = useState([c1, c2, c3]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (screenWidth <= 640) {
      setImages([c1, c3, c4]);
    } else {
      setImages([c1, c2, c3]);
    }
  }, [screenWidth]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // 5000ms = 5s

    // Clear interval on component unmount
    return () => clearInterval(interval);
  }, [currentIndex]); // Re-run effect if currentIndex changes

  return (
    <div className="relative w-full mx-auto">
      <div className="overflow-hidden relative h-64 sm:h-80 md:h-80 lg:h-[24rem]">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out transform ${
              index === currentIndex ? 'translate-x-0' : 'translate-x-full'
            } ${index < currentIndex ? '-translate-x-full' : ''}`}
          >
            <img src={image} alt={`Slide ${index}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white text-gray-800 p-2 rounded-full shadow-lg focus:outline-none"
      >
        ‹
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white text-gray-800 p-2 rounded-full shadow-lg focus:outline-none"
      >
        ›
      </button>
    </div>
  );
};

export default Carousel;
