import * as React from 'react';
import { Grid, Container, Typography, Box } from '@mui/material';

import { Trolleys, Retails, Cows } from '../../style-icon-svg/index.js';

const Product = () => {
  return (
    <Box
      sx={{
        backgroundColor:"#fffefe",
        mt: "3em",
      }}
    >
    <Container
      sx={{
        textAlign:"center", 
        mb:"3em",
        mt:"-1em",
      }}
    >
      <Typography
            sx={{
              mt:"0.5em", 
              mb:"1em",
              fontSize:"2em",
              textAlign:"center",
              fontWeight:"bold",
              color:"#921612",
            }}
          >
            Áreas de Atuação
          </Typography>
      <Grid 
          container spacing={2}
          sx={{
          }}
      >
        <Grid
          item xs={4}
        >
          <Trolleys />
          <Typography
            sx={{
              mt:"0.5em", 
              fontSize:"1.2em",
              color:"#515554"
            }}
          >
            Super-Mercado
          </Typography>
        </Grid>
        <Grid
          item xs={4}
        >
          <Retails />
          <Typography
            sx={{
              mt:"0.5em", 
              fontSize:"1.2em",
              color:"#515554"
            }}
          >
            Varejo
          </Typography>
        </Grid>
        <Grid
          item xs={4}
        >
          <Cows />
          <Typography
            sx={{
              mt:"0.5em", 
              fontSize:"1.2em",
              color:"#515554",
              mb:"3em"
            }}
          >
            Figorífico
          </Typography>
        </Grid> 
      </Grid>
    </Container>
    </Box>
  );
}

export default Product;
