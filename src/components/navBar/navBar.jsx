import React, { useState, useEffect } from "react";

import {
  Toolbar,
  Box,
  CssBaseline,
  AppBar,
} from "@mui/material";

import {
  MenuItem,
  MenuItemActive,
  Logo,
  OpenLinksButton,
  OpenLinksButtonActive,
} from "./styles";

import Logos from '../img/Logo.png' 

import { MenuMobile } from "./mobileMenu";

import { Link, animateScroll as scroll } from "react-scroll";

function Item(props) {
  const { sx, ...other } = props;
  return (
    <Box
      sx={{
        p: 1,
        m: 1,
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? "#101010" : "grey.100",
        color: (theme) =>
          theme.palette.mode === "dark" ? "grey.300" : "grey.800",
        border: "1px solid",
        borderColor: (theme) =>
          theme.palette.mode === "dark" ? "grey.800" : "grey.300",
        borderRadius: 2,
        fontSize: "0.875rem",
        fontWeight: "700",
        visibility: "hidden",
        ...sx,
      }}
      {...other}
    />
  );
}

const NavBar = () => {
  const [navbar, setNavbar] = useState(false);

  const [extendNavbar, setExtendNavbar] = useState(false);

  const scrollToTop = () => {
    scroll.scrollToTop();
  };
  useEffect(() => {
  }, [extendNavbar]);

  const NavbarStyle = {
    transition: "all 0.5s ease;",
    backgroundColor:"transparent",
    borderBottom: "none",
    height: "0em",
    width: "100%",
    display: "flex",
  };

  const NavbarActiveStyle = {
    backgroundColor: "black",
    color: "#ffffff",
    transition: "all 0.5s ease;",
    height: "5em",
  };

  const changeBackground = () => {
    if (window.scrollY >= 80) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  window.addEventListener("scroll", changeBackground);

  return (
    <React.Fragment>
      <CssBaseline />
      <AppBar
         position="fixed"
         sx={navbar ? NavbarActiveStyle : NavbarStyle}
      >
        <Toolbar>
          <Box sx={{ width: "100%" }}>
            <Box sx={{ display: "flex", p: 1, borderRadius: 1 }}>
              <Logo src={Logos} onClick={scrollToTop}></Logo>
              <Item sx={{ flexGrow: 1 }}>Item 1</Item>
              {navbar ? (
                <MenuItemActive onClick={scrollToTop}>HOME</MenuItemActive>
              ) : (
                <MenuItem onClick={scrollToTop}>HOME</MenuItem>
              )}
              {navbar ? (
                <MenuItemActive>
                  <Link
                    activeClass="active"
                    to="company"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    SOBRE
                  </Link>
                </MenuItemActive>
              ) : (
                <MenuItem>
                  <Link
                    activeClass="active"
                    to="company"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    SOBRE
                  </Link>
                </MenuItem>
              )}
              {navbar ? (
                <MenuItemActive>
                  <Link
                    activeClass="active"
                    to="product"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    PRODUTO
                  </Link>
                </MenuItemActive>
              ) : (
                <MenuItem>
                  <Link
                    activeClass="active"
                    to="product"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    PRODUTO
                  </Link>
                </MenuItem>
              )}
              {navbar ? (
                <MenuItemActive>
                  <Link
                    activeClass="active"
                    to="methodology"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    METODOLOGIA
                  </Link>
                </MenuItemActive>
              ) : (
                <MenuItem>
                  <Link
                    activeClass="active"
                    to="methodology"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    METODOLOGIA
                  </Link>
                </MenuItem>
              )}
               {navbar ? (
                <MenuItemActive>
                  <Link
                    activeClass="active"
                    to="footer"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    CONTATO
                  </Link>
                </MenuItemActive>
              ) : (
                <MenuItem>
                  <Link
                    activeClass="active"
                    to="footer"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    CONTATO
                  </Link>
                </MenuItem>
              )}
              {navbar ? (
                <OpenLinksButtonActive
                  onClick={() => {
                    setExtendNavbar((curr) => !curr);
                  }}
                >
                  {extendNavbar ? <>&#10005;</> : <> &#8801;</>}
                </OpenLinksButtonActive>
              ) : (
                <OpenLinksButton
                  onClick={() => {
                    setExtendNavbar((curr) => !curr);
                  }}
                >
                  {extendNavbar ? <>&#10005;</> : <> &#8801;</>}
                </OpenLinksButton>
              )}
              <MenuMobile
                menuIsVisible={extendNavbar}
                setMenuIsVisible={setExtendNavbar}
              />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </React.Fragment>
  );
};

export default NavBar;
