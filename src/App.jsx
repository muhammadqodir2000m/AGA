import React from 'react'
import Header from "./companents/Header/Header"
import './assets/i18n.jsx/i18n';
import Hero from './companents/Hero/Hero';
import Section from './companents/Section/Section'
import About from './companents/About/About';
import Futter from './companents/Futter/Futter';
const App = () => {
  return (
    <div>
        <Header/>
        <Hero/>
        <Section/>
        <About/>
        <Futter/>
    </div>
  )
}

export default App