import React from "react";

import Carousel from "react-elastic-carousel";

import {
  Box, Button
} from "@mui/material";

import cliente1 from "../img/imgClient/cliente1.png";
import cliente2 from "../img/imgClient/cliente2.png";
import cliente3 from "../img/imgClient/cliente3.png";
import cliente4 from "../img/imgClient/cliente4.png";
import cliente5 from "../img/imgClient/cliente5.png";
import cliente6 from "../img/imgClient/cliente6.png";
import cliente7 from "../img/imgClient/cliente7.png";
import cliente8 from "../img/imgClient/cliente8.png";
import cliente9 from "../img/imgClient/cliente9.png";
import cliente10 from "../img/imgClient/cliente10.png";
import cliente11 from "../img/imgClient/cliente11.png";
import cliente13 from "../img/imgClient/cliente13.png";

import './style.css';

const breakPoints = [
  { width: 1, itemsToShow: 1 },
  { width: 100, itemsToShow: 1, itemsToScroll: 1 },
  { width: 150, itemsToShow: 2 },
  { width: 300, itemsToShow: 4 }
];



export const CarrousselImages = (props) => {

  const { id } = props;

  const imgStyled = {
    width: "30%%",
    height: "30%%",
    margin: '0 auto',
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    py: 2,
    transition: "all 0.3s ease;",
    // borderRadius: 5,
    "&:hover":{
      py: 0,
      transform: 'scale(1.1)',
    }
  };

  return (
    <Box
      sx={{
        px: '1em',
        mt: '3em',
        mb: '4em',
        // bgcolor: '#e6e6e6'
      }}
      id={id}
    >
      <Carousel breakPoints={breakPoints}>
        <Box sx={imgStyled} component="img" src={cliente1} />
        <Box sx={imgStyled} component="img" src={cliente2} />
        <Box sx={imgStyled} component="img" src={cliente3} />
        {/* <Box sx={imgStyled} component="img" src={cliente4} /> */}
        <Box sx={imgStyled} component="img" src={cliente5} />
        <Box sx={imgStyled} component="img" src={cliente6} />
        <Box sx={imgStyled} component="img" src={cliente7} />
        <Box sx={imgStyled} component="img" src={cliente8} />
        <Box sx={imgStyled} component="img" src={cliente9} />
        {/* <Box sx={imgStyled} component="img" src={cliente10} /> */}
        <Box sx={imgStyled} component="img" src={cliente11} />
        {/* <Box sx={imgStyled} component="img" src={cliente13} /> */}
      </Carousel>
    </Box>
  );
}