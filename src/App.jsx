import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Footer from './Footer/Footer'
import Nav from './Nav/Nav'
import { Route, Routes } from 'react-router-dom'
import Home from './Home/Home'
import Products from './Products/Products'
import About from './About/About'
import ContactUs from './ContactUs/ContactUs'
import ProductsDetails from './ProductsDetails/ProductsDetails'
import Students from './Students/Students'
import ReduxProducts from './reduxProducts/ReduxProducts'
// import Banner from './Banner/Banner'

function App() {
  
  
  return (
    <>
    <Nav/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/products/:id' element={<ProductsDetails/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/contact' element={<ContactUs/>}/>
    <Route path='/students' element={<Students/>} />
    <Route path='/reduxproducts' element={<ReduxProducts/>} />

    </Routes>
    <Footer/>
    </>
  )
}

export default App




