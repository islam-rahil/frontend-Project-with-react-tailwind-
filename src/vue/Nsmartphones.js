import React, { useState, useEffect } from 'react';
import s1 from '../assets/iphone11.jpeg';
import s2 from '../assets/iphone13mini.jpeg';
import s3 from '../assets/iphone7.jpg';
import s4 from '../assets/iphonexr.jpg';
import s5 from '../assets/gs10.jpeg';

// Exemple de fonction pour récupérer la taille de la fenêtre (à inclure si ce n'est pas déjà défini dans votre projet)
const useWindowSize = () => {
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

  return windowSize;
};

const smartp = [
  {
    name: 'Iphone 13 pro',
    Image: s1,
    marque: 'Apple',
    prix: '750 $',
  },
  {
    name: 'Iphone 13 mini',
    Image: s2,
    marque: 'Apple',
    prix: '650 $',
  },
  {
    name: 'Iphone 7',
    Image: s3,
    marque: 'Apple',
    prix: '350 $',
  },
  {
    name: 'Iphone XR',
    Image: s4,
    marque: 'Apple',
    prix: '550 $',
  },
  {
    name: 'Galaxy S10',
    Image: s5,
    marque: 'Samsung',
    prix: '600 $',
  },
];

export default function Nselc() {
  const screenWidth = useWindowSize().width;
  const [disableParallax, setDisableParallax] = useState(false);
 

  useEffect(() => {
    if (screenWidth <= 640) {
      setDisableParallax(true);
    } else {
      setDisableParallax(false);
     // Close the menu when switching to desktop view
    }
  }, [screenWidth]);


  return (
    <div className="flex justify-center items-center mb-5">
      <div className="w-5/6 align-middle self-center">
        <h2 className="text-3xl text-cyan-600 font-bold m-3 p-2 pl-0 ml-0">
          Notre sélection de smartphones
        </h2>
        <div className={`grid ${!disableParallax ? 'grid-cols-5' : 'grid-cols-2'} gap-3 `}>
          {smartp.map((s, index) => (
            <div
              className="flex flex-col justify-start items-start border-solid border-2 gap-1 rounded  "
              key={index}
            >
              <img src={s.Image} alt={s.name} className="mb-2 mt-2" />
              <p className="m-1 ml-2 text-cyan-600 font-bold">{s.name}</p>
              <p className="m-1 ml-2 font-semibold">{s.prix}</p>
              <div className="flex justify-center w-full">
                <button className="bg-cyan-600 text-white rounded p-1 pl-3 pr-3 m-2">Acheter</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
