import * as React from 'react';

import { Link,} from "react-scroll";

import { Grid, Typography, Box, Container } from '@mui/material';

import { Facebook as FacebookIcon } from '../../style-icon-svg';
import { Instagram as InstagramIcon } from '../../style-icon-svg';
import { WhatsApp as WhatsAppIcon } from '../../style-icon-svg';
import { MapPin } from '../../style-icon-svg';

import {Link as Links} from '@mui/material';

const Footer = ( {id} ) => {

  const date = new Date();

  const currentYear = date.getFullYear();

  return (
    <Box id={id}
      sx={{ 
        color: "white", 
        backgroundColor:"#191918",
        textAlign: "center",  
      }}
    >
      <Container>
        <Grid
          container spacing={3} 
          sx={{
            py:"4em",
          }}
        >
          <Grid  item md={3} xs={12}>
          <Typography
              sx={{
                fontSize:"1.3em",
                textAlign: "center", 
                fontWeight:"bold"
              }}
            >
              Geral
            </Typography>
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
                  fontSize:"1em", 
                  cursor:"pointer",
                  '&:hover': {
                    transition:"0.5s",
                    color:"#d1201a",
                  },
                }}
              >
                  Produto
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
                fontSize:"1em",
                cursor:"pointer",
                '&:hover': {
                  transition:"0.5s",
                  color:"#d1201a",
                },
              }}
              >
                  Sobre
              </Typography>
              </Link>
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
                  fontSize:"1em",
                  cursor:"pointer",
                  '&:hover': {
                    transition:"0.5s",
                    color:"#d1201a",
                  },
                }}
                >
                    Início
                </Typography>
              </Link>
          </Grid>
          <Grid item md={3} xs={12}>
            <Typography
              sx={{
                fontSize:"1.3em",
                textAlign: "center", 
                fontWeight:"bold",
              }}
            >
              Endereço
            </Typography>
            <Links 
              href='https://www.google.com/maps/place/Digital+Software+Solutions/@-20.2104939,-50.9305474,17z/data=!4m5!3m4!1s0x9499c703590227cb:0x308ae97157fda6ab!8m2!3d-20.2091674!4d-50.929538?hl=pt-BR'
              target="_blank"
              sx={{
                textDecoration:"none",
                color:"inherit",
              }}
            >
              <Typography
                sx={{
                  fontSize:"1em",
                  '&:hover': {
                    transition:"0.5s",
                    color:"#d1201a",
                  },
                }}
              >
                Núcleo Tecnológico
                Santa Fé do Sul - SP
                <MapPin />
              </Typography>
            </Links>
          </Grid>
          <Grid
            item md={3} xs={12}
            sx={{
              mb:"3em"
            }}
          >
            <Typography
                sx={{
                  fontSize:"1.3em",
                  textAlign: "center", 
                  fontWeight:"bold"
                }}
              >
                Contato
              </Typography>
              <Typography
                sx={{
                  fontSize:"'1em",
                  textAlign: "justify", 
                }}
              >
                digitalinf@gmail.com
              </Typography>
              <Typography
                sx={{
                  fontSize:"'1em",
                  textAlign: "justify", 
                }}
              >
                (17) 99791-7316
              </Typography>
          </Grid>
          <Grid
            item md={3} xs={12}
          >
            <Typography
              sx={{
                fontSize:"1.3em",
                textAlign: "center", 
                mb:"0.5em",
                fontWeight:"bold"
              }}
            >
              Redes Sociais
            </Typography>
            <Links href="https://www.facebook.com/digitalsoftwaresolutionssfs"
              sx={{
                color:"inherit"
              }}
              target="_blank"
            >
              <FacebookIcon 
                sx={{
                  ml:"1em",
                  mr:"1em"
                }}
              />
            </Links>
            <Links href="https://www.instagram.com/digital_softwaresolutions/"
              sx={{
                color:"inherit"
              }}
              target="_blank"
            >
              <InstagramIcon 
                sx={{
                  mr:"1em"
                }}
              />
            </Links>
            <Links href="https://whats.link/digitalsoftwaresolutions"
              sx={{
                color:"inherit"
              }}
              target="_blank"
            >
              <WhatsAppIcon 
                sx={{
                  mr:"1em"
                }}
              />
            </Links>
          </Grid>
        </Grid>  
      </Container>
      <Grid
        sx={{
          borderTop:"1px solid #232323",
          backgroundColor:"#191918",
          textAlign: "center", 
        }}
      >
        <Container>
          <Typography
              sx={{
                fontSize:"1em",
                textAlign: "center", 
                color:"white",
                py:"1em"
              }}
            >
              Digital Software Solutions - {currentYear} - Direitos
              Reservados
              Politica de Privacidade
              Termos de Uso
            </Typography>
          </Container>
      </Grid>
    </Box>
  );
}

export default Footer;