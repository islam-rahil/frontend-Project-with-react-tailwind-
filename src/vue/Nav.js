import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.png';
import useWindowsize from '../hooks/useWindowsize';

export default function Nav() {
  const screenWidth = useWindowsize().width;
  const [disableParallax, setDisableParallax] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (screenWidth <= 640) {
      setDisableParallax(true);
    } else {
      setDisableParallax(false);
      setIsMenuOpen(false); // Close the menu when switching to desktop view
    }
  }, [screenWidth]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="p-3 text-xl bg-black flex justify-between items-center " role="navigation" aria-label="Main Navigation">
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="logo" className="h-14 w-auto" />
      </div>

      {/* Desktop Menu */}
      {!disableParallax && (
        <ul className="flex gap-6 items-center m-3">
          <li><a href="/" className="text-white p-2 hover:underline focus:underline">Home</a></li>
          <li><a href="/Shop" className="text-white p-2 hover:underline focus:underline">Shop</a></li>
           <li><a href="/Aide" className="text-white p-2 hover:underline focus:underline">Aide</a></li>
           <li><a href="/Join Us" className="text-white p-2 hover:underline focus:underline">Join Us</a></li>
         
        </ul>
      )}

      {/* Mobile Menu */}
      {disableParallax && (
        <div className="relative">
          {/* Hamburger Icon */}
          <button
            className="m-3 z-50 relative focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`block w-8 h-1 bg-white mb-1 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
            ></span>
            <span
              className={`block w-8 h-1 bg-white mb-1 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}
            ></span>
            <span
              className={`block w-8 h-1 bg-white mb-1 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            ></span>
          </button>

          {/* Mobile Dropdown Menu */}
          <ul
            className={`flex fixed top-0 left-0 h-full w-full bg-black justify-center gap-3 items-center flex-col transition-transform duration-500 ease-in-out ${
              isMenuOpen ? 'translate-x-0' : 'translate-x-full'
            } z-40`}
            role="menu"
          >
            <li role="menuitem"><a href="/" className="text-white text-2xl p-4 hover:underline focus:underline">Home</a></li>
            <li role="menuitem"><a href="/Shop" className="text-white text-2xl p-4 hover:underline focus:underline">Shop</a></li>
            <li role="menuitem"><a href="/Aide" className="text-white text-2xl p-4 hover:underline focus:underline">Aide</a></li>
            <li role="menuitem"><a href="/Join Us" className="text-white text-2xl p-4 hover:underline focus:underline">Join Us</a></li>
        
          </ul>
        </div>
      )}
    </nav>
  );
}
