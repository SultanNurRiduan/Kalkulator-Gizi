import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from '../element/ScrollToTop'
import Header from './Header'

const AppLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      
      <Navbar />
      <Header/>
      <div className="md:max-w-7xl md:mx-auto">
        
        <main className="justify-evenly md:flex md:gap-8  ">
          <div className="">
            {children}
            </div>
        </main>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default AppLayout