import './App.css';
import Navbar from './components/nav/navBar';
import Footer from './components/Screens/footer'
import About from './components/Screens/about';
import Information1 from './components/Screens/information/information1';
import Information2 from './components/Screens/information/information2';
import Product from './components/Screens/product';
import Home from './components/Screens/home';
import Client from './components/Screens/client';
import ContentBox from './components/Screens/contentBox';
import Whatsapp from './components/Screens/Whatsapp';
import OmegaIs from './components/Screens/information/whatIsOmega';
import WhyOmega from './components/Screens/information/whyOmega';
import { CarrousselImages } from './components/carousel-images';
import { MenuMobile } from './components/nav/navBarMob';

import * as React from 'react';

function App() {
  return (
    <>
      <MenuMobile />
      <Home id="home" />
      {/* <Whatsapp /> */}
      <About id="company" />
      {/* <Information2 /> */}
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
