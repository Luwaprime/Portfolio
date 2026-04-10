import React from 'react';
import './App.css';
import About from './components/About';
import Footer from './components/Footer';
import Contact from './components/Contact';
import Project from './components/project';
import Skills from './components/skills';
import Home from './components/Home';
import WhatsappFloat from './components/WhatsappFloat';
import HireMeFloat from './components/HireMeFloat';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
function App() {
  return (
    <div className="App">
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
       <Project/>
      <Contact/>
      <Services/>
      <Testimonials/>
      <Footer/>
      <HireMeFloat/>
      <WhatsappFloat/>
    </div>
  );
}
export default App;