import { Route, Routes } from 'react-router';
import React, { useState, useEffect } from 'react';
import './App.css';
// import BestSelling from './components/bestselling/BestSelling';= AFTER THE OPENING.
import Header from './components/header/Header';
import Home from './pages/home/Home';
import Contact from './pages/contact/Contact';
import Footer from './components/footer/Footer';
import AboutUs from './pages/aboutus/AboutUs';
import LoadingSpinner from './components/loadingspinner/LoadingSpinner';


function App() {
    const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }
  return (
    <div className="App">
  <Header />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<AboutUs />} />
      </Routes>
  <Footer />
    </div>
  );
}

export default App;
