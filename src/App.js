import './App.css';
import Footer from './components/Screens/footer/footer'
import About from './components/Screens/about/about';
import Information1 from './components/Screens/information/information1';
import Product from './components/Screens/product/product';
import Home from './components/Screens/home/home';
import ContentBox from './components/Screens/contentBox/contentBox';
import OmegaIs from './components/Screens/information/whatIsOmega';
import WhyOmega from './components/Screens/information/whyOmega';
import { CarrousselImages } from './components/carousel-images';
import NavBar from './components/navBar/navBar'

import * as React from 'react';

function App() {
  return (
    <>
      <NavBar />
      <Home id="home" />
      <About id="company" />
      <Product />
      <Information1 id="product" />
      <OmegaIs />
      <WhyOmega />
      <ContentBox id="methodology"/>
      <CarrousselImages />                                                
      <Footer id="footer" />
    </>
  );
}

export default App;
