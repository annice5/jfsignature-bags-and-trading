import React from 'react'
import Hero from './components/hero'
import Products from './components/products'
import WhyChooseUs from './components/whyChooseUs'
import SpecialOffers from './components/specialOffers'
import DiverseSelection from './components/diverseSelection'
import ContactUs from './components/contactUs'

const Home = () => {
  return (
    <div>
  <Hero/>
  <Products/>
  <WhyChooseUs/>
  <SpecialOffers/>
  <DiverseSelection/>
  <ContactUs/>
  
    </div>
  )
}

export default Home