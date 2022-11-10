import * as React from 'react';
import { Grid, Typography, Container, Box } from '@mui/material';
import Lottie from 'react-lottie'
import Animation from "../animations/Animation.json";

const About = ( { id } ) => {

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: Animation,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid slice"
        }
      };

  return (
    <Box
     id={id}
     sx={{
        backgroundColor:"#fffefe",
        pb:"2em"
     }} 
    >
        <Container>
            <Grid 
            container spacing={2}
            sx={{
                mt:"5em"
            }}
            >
                <Typography
                title="empresa"
                ></Typography>
                <Grid
                    item xs={12} md={7}
                    sx={{
                    }}
                >
                    <Box 
                        sx={{
                            mr:{ xs:"0" , md:"5em" }
                        }}
                    >
                        <Lottie 
                        options={defaultOptions}
                        height={300}
                        width={400}
                        />
                    </Box>
                </Grid>
                <Grid 
                    item xs={12} md={5}
                    sx={{
                       mt: '1em',
                    }}
                >
                    <Typography 
                        sx={{
                            fontSize:"2em",
                            textAlign:"",
                            fontWeight:"bold",
                            color:"#921612",
                        }}
                    > 
                        Saiba mais sobre nós
                    </Typography>
                    <Typography
                        sx={{
                            fontSize:"1.2em",
                            textAlign:"justify",
                            mb: { xs:"0em" , md: "3em"},
                            color:"#515554",
                            mt:{xs:"0em" , md:"1em"}
                        }}
                    >
                        A Digital Software Solutions 
                        está integrada no mercado de automação 
                        comercial, com o desenvolvimento do sistema OMEGA, 
                        no qual auxilia nossos clientes na gestão
                        de estoques, integrações, relatórios, 
                        documentações fiscais, entre outros.
                    </Typography>
                </Grid>
                
        </Grid>
     </Container>
    </Box>
  );
}

export default About;
