

import './App.css'

import { Routes, Route } from 'react-router-dom';
import Navbar from './navbar/navbar';
import Home from './HOME/home';
import About from './ABOUT/about';
import Work from './WORK/work';
import Services from './Services/services';
import Testimonal from './Testimonal/testimonal';
import Contact from './Contact/contact';

function App() {


  return (
    <>
      <Navbar />
      <Routes >
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path='/services' element={<Services />} />
        <Route path='/testimonal' element={<Testimonal />} />
        <Route path='/contact' element={<Contact />} />
      </Routes >

    </>


  )
}

export default App
