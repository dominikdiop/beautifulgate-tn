import React from 'react';
import './Home.css';
import Hero from '../../components/hero/Hero';
import JeansCoffe from "../../components/jeanscoffee/JeansCoffee"

function Home() {
  return (
      <div className="Home">
     <Hero />
     <JeansCoffe />
      </div>
  );
}

export default Home;