import React from 'react'
import Navbar from '../components/pages/navbar'
import Footer from '../components/pages/footer'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default RootLayout