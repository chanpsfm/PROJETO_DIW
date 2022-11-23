/* eslint-disable jsx-a11y/anchor-is-valid */
import { Container } from './styles';

import { Typography } from '@mui/material';

import { IoClose } from 'react-icons/io5';

import { useEffect } from 'react';

import { Link } from "react-scroll";

export const MenuMobile = ({ menuIsVisible, setMenuIsVisible }) => {

  useEffect(() => {
    document.body.style.overflowY = menuIsVisible ? 'hidden' : 'auto';
  }, [menuIsVisible])

  return (
    <Container isVisible={menuIsVisible} >
      <IoClose size={45} onClick={() => setMenuIsVisible(false)} />
      <nav>
        <Link
          activeClass="active"
          to='home'
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          onClick={() => setMenuIsVisible(false)}
        >
          <Typography sx={{ cursor:"pointer" }}>
            HOME
          </Typography>
        </Link>
        <Link
          activeClass="active"
          to="company"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          onClick={() => setMenuIsVisible(false)}
        >
          <Typography sx={{ cursor:"pointer" }}>
              SOBRE
          </Typography>
        </Link>
        <Link
          activeClass="active"
          to="product"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          onClick={() => setMenuIsVisible(false)}
        >
          <Typography sx={{ cursor:"pointer" }}>
            PRODUTO
          </Typography>
        </Link>
        <Link
          activeClass="active"
          to="methodology"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          onClick={() => setMenuIsVisible(false)}
        >
          <Typography sx={{ cursor:"pointer" }}>
            METODOLOGIA
          </Typography>
        </Link>
        <Link
          activeClass="active"
          to="footer"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          onClick={() => setMenuIsVisible(false)}

        >
          <Typography sx={{ cursor:"pointer" }}>
            CONTATO
          </Typography>
        </Link>
      </nav>
    </Container>
  )
}