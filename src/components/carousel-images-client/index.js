import React from "react";

import Carousel from "react-elastic-carousel";

import OMEGA from "../img/OMEGA";
import InterfaceOmega from "../img/InterfaceOmega.png";

import {
  Box,
} from "@mui/material";

const breakPoints = [
  { width: 1, itemsToShow: 1 },
  { width: 550, itemsToShow: 1, itemsToScroll: 1 },
  { width: 768, itemsToShow: 2 },
  { width: 1200, itemsToShow: 3 }, 
];



export const CarrousselImagesClient = (props) => {

  const { id } = props;

  const imgStyled = {
    width: "100%",
    height: "100%",
    margin: '0 auto',
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    py: 2,
    transition: "all 0.3s ease;",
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
      </Carousel>
    </Box>
  );
}
