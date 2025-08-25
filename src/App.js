import React from 'react';
import './App.css';
import Nav from './vue/Nav';
import Carousel from './vue/Carousel';
import Service from './vue/service';
import Nselc from './vue/Nsmartphones';
import Shop from './page/shop';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JoinUs from './page/Joinus';
import Aide from './page/Aide';

// Créer un composant Home pour la page d'accueil
function Home() {
  return (
    <div>
      <Carousel />
      <Nselc />
      <Service />
    </div>
  );
}

function App() {
  return (
    <div>
      <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/Shop" element={<Shop />} />
          <Route path="/Join Us" element={<JoinUs />} />
          <Route path="/Aide" element={<Aide />} />
          
        </Routes>
      </Router>
    </div>
  );
}

export default App;
