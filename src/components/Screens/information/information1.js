import * as React from 'react';
import { Grid, Typography, Container, Box } from '@mui/material';

import Lottie from 'react-lottie'
import userAnimation from '../../animations/userAnimation.json';

const Information1 = ( {id} ) => {

      const defaultOptions2 = {
        loop: true,
        autoplay: true,
        animationData: userAnimation,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid slice"
        }
      };

  return (
    <Box id={id} 
        sx={{
            backgroundColor:"#f8f9fa",
            pb:"4em"
        }}
    >
    <Container>
        <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
                <Lottie 
                    options={defaultOptions2}
                    height={270}
                    width={210}
                />
            </Grid>
            <Grid 
                item xs={12} md={5}
                sx={{
                    mt:"-4em"
                }}
            >
                <Typography
                    sx={{
                        fontSize:"2em",
                        fontWeight:"bold",
                        color:"#921612",
                        mt:{xs:"1em" , md:"2em"},
                    }}
                >
                    Conheça o Omega
                </Typography>
                <Typography
                    sx={{
                        fontSize:"1.3em",
                        textAlign:"justify",
                        color:"#515554",
                        mt:{xs:"1em" , md:"1em"},
                    }}
                >
                    A aplicação OMEGA foi desenvolvida a fim de proporcionar uma interface
                    agradável e intuitiva para os usuários, possibilitando a melhora na gestão da organização,
                    produtividade, qualidade, competitividade e lucratividade do negócio.
                </Typography>
            </Grid>
        </Grid>
     </Container>
    </Box>
  );
}

export default Information1;
