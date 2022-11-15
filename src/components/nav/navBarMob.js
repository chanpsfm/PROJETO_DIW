/* eslint-disable jsx-a11y/anchor-is-valid */
import { Container } from './styles';
import { IoClose } from 'react-icons/io5';
import { useEffect } from 'react';

import {
    Button,
  } from "@mui/material";

  import { Link, animateScroll as scroll } from "react-scroll";


export const MenuMobile = ({ menuIsVisible, setMenuIsVisible}) =>{

    useEffect(() => {
        document.body.style.overflowY = menuIsVisible ? 'hidden' : 'auto';
    },[menuIsVisible])

    const scrollToTop = () => {
        scroll.scrollToTop();
        setMenuIsVisible(false)
      };

    return (
        <Container isVisible={menuIsVisible}>
            <IoClose size={45} onClick={() => setMenuIsVisible(false)} />
            <nav>
                <a href="#" onClick={scrollToTop}>HOME</a>
                <a href="#" >
                    <Link
                    activeClass="active"
                    to="aboutUs"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    onClick={() => setMenuIsVisible(false)}
                  >
                    SOBRE
                  </Link> </a>
                <a href="#">
                <Link
                    activeClass="active"
                    to="products"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    onClick={() => setMenuIsVisible(false)}
                  >
                    PRODUTO
                  </Link>
                </a>
                <a href="#">   <Link
                    activeClass="active"
                    to="footer"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    onClick={() => setMenuIsVisible(false)}

                  >
                    CONTATO
                  </Link></a>
                <Button variant="outlined" sx={{ borderColor: '#ffffff', color: '#ffffff' }}>
                  <a href="https://gesmaq-front-suporte.vercel.app/login" target="_blank">
                    ÁREA DO GESTOR
                  </a>
                </Button>
            </nav>
        </Container>
    )
}