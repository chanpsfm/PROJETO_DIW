/* eslint-disable jsx-a11y/anchor-is-valid */
import { Container } from './styles';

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
          HOME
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
          SOBRE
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
          PRODUTO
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
          METODOLOGIA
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
          CONTATO
        </Link>
      </nav>
    </Container>
  )
}