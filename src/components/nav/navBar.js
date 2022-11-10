import * as React from 'react';
import { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AdbIcon from '@mui/icons-material/Adb';
import { Link, animateScroll as scroll } from "react-scroll";

import {
  Button,
  Container,
  Menu,
  Typography,
  Toolbar,
  Box,
  keyframes,
  AppBar
} from '@mui/material';

import Logo from '../img/Logo.png';
import estrela from '../img/estrela.webp';
import { WhatsApp } from '../style-icon-svg';

const Navbar = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const [navbar, setNavbar] = useState(false);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const scrollToTop = () => {
    scroll.scrollToTop();
  };

  const NavbarStyle2 = {
    transition: "all 0.5s ease;",
    backgroundColor: "transparent",
    borderBottom: "none",
    height: "0em",
    width: "100%",
    display: "flex",
  };

  const NavbarStyle1 = {
    backgroundImage: `url(${estrela})`,
    backgroundColor: "transparent",
    color: "#ffffff",
    transition: "all 0.5s ease;",
    height: "4.5em",
  };

  const changeBackground = () => {
    if (window.scrollY >= 80) {
      setNavbar(true);
      console.log("oi");
    } else {
      setNavbar(false);
    }
  };

  window.addEventListener("scroll", changeBackground);

  return (
    <AppBar
      position="fixed"
      sx={navbar ? NavbarStyle1 : NavbarStyle2}
    >
      <Container
        maxWidth="xl"
      >
        <Toolbar disableGutters>
          <Container
            sx={{
              width: { md: '10em' },
              '&:hover': {
                cursor: "pointer"
              },
            }}
          >
            <Link
              activeClass="active"
              to="home"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
            >
              <img src={Logo} />
            </Link>
          </Container>
          <Typography
            variant="h6"
            noWrap
            component="a"
            href=""
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 600,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
          </Typography>

          <Box
            sx={{
              flexGrow: 1,
              display: {
                xs: 'flex',
                md: 'none'
              }
            }}
          >
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
              }}
            >
              <Link
                activeClass="active"
                to="home"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
              >
                <Typography
                  sx={{
                    cursor: "pointer",
                    mb: "0.5em"
                  }}
                >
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
              >
                <Typography
                  sx={{
                    cursor: "pointer",
                    mb: "0.5em"
                  }}
                >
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
              >
                <Typography
                  sx={{
                    cursor: "pointer",
                    mb: "0.5em"
                  }}
                >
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
              >
                <Typography
                  sx={{
                    cursor: "pointer",
                    mb: "0.5em"
                  }}
                >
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
              >
                <Typography
                  sx={{
                    cursor: "pointer"
                  }}
                >
                  CONTATO
                </Typography>
              </Link>
            </Menu>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'block' },
              width: "100vh"
            }}
          >
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: 'none', md: 'flex' },
                ml: "80vh"
              }}
            >
              <Link
                activeClass="active"
                to="home"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
              >
                <Typography
                  sx={{
                    mr: "1em",
                    ml: "2em",
                    textAlign: "center",
                    fontSize: "1em",
                    cursor: "pointer",
                    fontWeight: "bold",
                    borderBottom: "1px solid transparent",
                    '&:hover': {
                      borderBottom: "1px solid white",
                      transition: "1s",
                    },
                  }}
                >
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
              >
                <Typography
                  sx={{
                    mr: "1em",
                    textAlign: "center",
                    fontSize: "1em",
                    cursor: "pointer",
                    fontWeight: "bold",
                    borderBottom: "1px solid transparent",
                    '&:hover': {
                      borderBottom: "1px solid white",
                      transition: "0.5s",
                    },
                  }}
                >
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
              >
                <Typography
                  sx={{
                    mr: "1em",
                    textAlign: "center",
                    fontSize: "1em",
                    cursor: "pointer",
                    fontWeight: "bold",
                    borderBottom: "1px solid transparent",
                    '&:hover': {
                      borderBottom: "1px solid white",
                      transition: "0.5s",
                    },
                  }}
                >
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
              >
                <Typography
                  sx={{
                    mr: "1em",
                    textAlign: "center",
                    fontSize: "1em",
                    cursor: "pointer",
                    fontWeight: "bold",
                    borderBottom: "1px solid transparent",
                    '&:hover': {
                      borderBottom: "1px solid white",
                      transition: "0.5s",
                    },
                  }}
                >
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
              >
                <Typography
                  sx={{
                    mr: "1em",
                    textAlign: "center",
                    fontSize: "1em",
                    cursor: "pointer",
                    fontWeight: "bold",
                    borderBottom: "1px solid transparent",
                    '&:hover': {
                      borderBottom: "1px solid white",
                      transition: "0.5s",
                    },
                  }}
                >
                  CONTATO
                </Typography>
              </Link>
            </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>


  );
}
export default Navbar;
