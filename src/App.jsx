import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './page/Home/Home';
import About from './page/About/About';
import Subscribe from './page/Subscribe/Subscribe';
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
   useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
	 <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/Subscribe" element={<Subscribe />} />
    </Routes>
  )
}
