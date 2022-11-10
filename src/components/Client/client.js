import React, { useRef, useState, useEffect } from "react";

import "./client.css";

import { motion } from "framer-motion";

import {
  Container,
  Box,
  Typography,
  IconButton,
} from "@mui/material";


import Client1 from "../img/cliente1.png";
import Client2 from "../img/cliente2.png";

const ActionArea = ({ id}) => {
  const [width, setWidth] = useState(0);
  const carousel = useRef();

  useEffect(() => {
    setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
  }, []);

  const iconStyled = {
    width: '9rem',
    height: '9rem',
    margin: '0 auto',
  };

  const imgStyled = {
    width: "100%",
    height: "100%",
    margin: '0 auto',
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
  };

  return (
    <Container 
        sx={{
            mt:"9em"
        }} 
        id={id}
    >
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          mb: 3,
          color: "#921612",
          fontWeight:"bold",
        }}
      >
        Clientes
      </Typography>
      <motion.div
        ref={carousel}
        className="carousel"
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          className="inner-carousel"
        >
          <motion.div className="item">
              <Box sx={iconStyled} component="img" src={Client1} />
            <Typography variant="h5" sx={{ color: "#66666f", }}>Santa Fé do Sul</Typography>
          </motion.div>

          <motion.div className="item">
              <Box sx={iconStyled} component="img" src={Client2} />
            <Typography variant="h5" sx={{ color: "#66666f", }}>Santa Fé do Sul</Typography>
          </motion.div>

          {/* <motion.div className="item">
              <Box sx={iconStyled} component="img" src={agricultura} />
            <Typography variant="h5" sx={{ color: "#66666f", }}>Florestal</Typography>
          </motion.div>

          <motion.div className="item">
              <Box sx={iconStyled} component="img" src={agricultura} />
            <Typography variant="h5" sx={{ color: "#66666f" }}>Infraestrutura</Typography>
          </motion.div>

          <motion.div className="item">
              <Box sx={iconStyled} component="img" src={agricultura} />
            <Typography variant="h5" sx={{ color: "#66666f", }}>Locação</Typography>
          </motion.div>

          <motion.div className="item">
              <Box sx={iconStyled} component="img" src={agricultura} />
            <Typography variant="h5" sx={{ color: "#66666f", }}>Logística</Typography>
          </motion.div> */}
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default ActionArea;