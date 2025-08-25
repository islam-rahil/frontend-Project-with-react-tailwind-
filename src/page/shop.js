import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import s1 from '../assets/iphone11.jpeg';
import s2 from '../assets/iphone13mini.jpeg';
import s3 from '../assets/iphone7.jpg';
import s4 from '../assets/iphonexr.jpg';
import s5 from '../assets/gs10.jpeg';

export default function Shop() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const smartphones = [
    { name: 'Iphone 13 pro', image: s1, marque: 'Apple', prix: 750 },
    { name: 'Iphone 13 mini', image: s2, marque: 'Apple', prix: 650 },
    { name: 'Iphone 7', image: s3, marque: 'Apple', prix: 350 },
    { name: 'Iphone XR', image: s4, marque: 'Apple', prix: 550 },
    { name: 'Galaxy S10', image: s5, marque: 'Samsung', prix: 600 },
  ];

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [marque, setMarque] = useState('');
  const [filteredSmartphones, setFilteredSmartphones] = useState(smartphones);

  useEffect(() => {
    const filtered = smartphones.filter(s => {
      const price = s.prix;
      const matchesMinPrice = minPrice === '' || price >= parseInt(minPrice);
      const matchesMaxPrice = maxPrice === '' || price <= parseInt(maxPrice);
      const matchesMarque = marque === '' || s.marque === marque;
      return matchesMinPrice && matchesMaxPrice && matchesMarque;
    });
    setFilteredSmartphones(filtered);
  }, [minPrice, maxPrice, marque, smartphones]);

  const handleMinPriceChange = (e) => setMinPrice(e.target.value);
  const handleMaxPriceChange = (e) => setMaxPrice(e.target.value);
  const handleMarqueChange = (e) => setMarque(e.target.value);

  const resetFilter = () => {
    setMinPrice('');
    setMaxPrice('');
    setMarque('');
  };

  const isMobile = windowSize.width <= 640;

  return (
    <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-4`}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1}}
        transition={{ duration: 1.5, ease: "easeIn" }}

      className={`h-[600px] bg-[#000] flex flex-col m-3 p-4 mt-8 rounded ${isMobile ? 'relative' : 'fixed w-60'}`}
      >
     
        <h1 className="text-center text-white w-full text-lg font-semibold mb-2">Filtrer par marque</h1>
        <select className='rounded text-neutral-400 p-2 m-1' name='Marque' value={marque} onChange={handleMarqueChange}>
          <option value="" hidden>Marque</option>
          <option value="Apple">Apple</option>
          <option value="Samsung">Samsung</option>
        </select>
        <h1 className="text-center text-white w-full text-lg font-semibold mb-2">Filtrer par prix</h1>
        <input type="number" className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 m-1" value={minPrice} onChange={handleMinPriceChange} placeholder="Prix min" />
        <input type="number" className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 m-1" value={maxPrice} onChange={handleMaxPriceChange} placeholder="Prix max" />
        <button onClick={resetFilter} className="mt-2 bg-red-500 text-white rounded p-2 hover:bg-red-600">Réinitialiser</button>
      
      </motion.div>
     

      <div className={`flex justify-center items-start ${isMobile ? '' : 'ml-[260px]'} ${isMobile ? 'mb-5' : 'mb-5 md:items-center'}`}>
        <div className="w-full md:w-5/6">
          <h2 className="text-3xl text-cyan-600 font-bold m-3 p-2 pl-0 ml-0">Shop</h2>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1}}
            transition={{ duration: 2.5 }}
            className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-5'} gap-3`}
          >
            {filteredSmartphones.map((s, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2.5 }}
                className="flex flex-col justify-start items-start border-solid border-2 gap-1 rounded p-3 shadow-lg"
              >
                <img src={s.image} alt={s.name} className="mb-2 mt-2 w-full object-cover h-48" />
                <p className="m-1 ml-2 text-cyan-600 font-bold">{s.name}</p>
                <p className="m-1 ml-2 font-semibold">{s.prix} $</p>
                <div className="flex justify-center w-full">
                  <button className="bg-cyan-600 text-white rounded p-2 hover:bg-cyan-700">Acheter</button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
