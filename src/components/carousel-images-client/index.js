import React, { useState } from "react";

import Carousel from "react-elastic-carousel";

import OMEGA from "../img/OMEGA";
import InterfaceOmega from "../img/InterfaceOmega.png";

import {
  Container,
  IconButton,
  Typography,
  Box,
  Grid,
  useTheme,
  useMediaQuery,
  Card,
  CardMedia,
} from "@mui/material";

const breakPoints = [
  { width: 1, itemsToShow: 1 },
  { width: 550, itemsToShow: 1, itemsToScroll: 1 },
  { width: 768, itemsToShow: 2 },
  { width: 1200, itemsToShow: 3 }, 
];



export const CarrousselImagesClient = (props) => {

  const { id } = props;

  const itemData = [
    {
      img: 'lista1.src',
      title: 'Breakfast',
    },
    {
      img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
      title: 'Burger',
    },
  ];

  const imgStyled = {
    width: "100%",
    height: "100%",
    margin: '0 auto',
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    py: 2,
    transition: "all 0.3s ease;",
    // "&:hover":{
    //   py: 0,
    //   transform: 'scale(1.5)',
    // }
  };

  return (
    <Box
      sx={{
        px: '1em',
        mt: '3em',
        mb: '1em',
      }}
      id={id}
    >
      <Carousel breakPoints={breakPoints}>
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={InterfaceOmega} />
        {/* <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} />
        <Box sx={imgStyled} component="img" src={OMEGA} /> */}
      </Carousel>
    </Box>
  );
}
