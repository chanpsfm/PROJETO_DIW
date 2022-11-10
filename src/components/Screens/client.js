import * as React from 'react';
import { Grid, Container, Typography, Box } from '@mui/material';

import AgricultureIcon from '@mui/icons-material/Agriculture';

import Cliente1 from '../img//imgClient/cliente1.png';
import Cliente2 from '../img//imgClient/cliente2.png';
import Cliente3 from '../img//imgClient/cliente3.png';
import Cliente4 from '../img//imgClient/cliente4.png';
import Cliente5 from '../img//imgClient/cliente5.png';
import Cliente6 from '../img//imgClient/cliente6.png';
import Cliente7 from '../img//imgClient/cliente7.png';
import Cliente8 from '../img//imgClient/cliente8.png';
import Cliente9 from '../img//imgClient/cliente9.png';
import Cliente10 from '../img//imgClient/cliente10.png';
import Cliente11 from '../img//imgClient/cliente11.png';

const Client = () => {
  return (
    <Box
      sx={{
        backgroundColor:"#f8f9fa",
        pt:"3em",
        pb:"1em"
      }}
    >
    <Container
      sx={{
        textAlign:"center", 
        mb:"3em",
      }}
    >
      <Typography
            sx={{
              fontSize:"2em",
              textAlign:"center",
              fontWeight:"bold",
              color:"#921612",
            }}
          >
            Alguns de nossos Clientes
      </Typography>
      <Grid 
          container spacing={1}
      >
        <Grid
          item xs={6} md={3}
          sx={{
            mt:"6em"
          }}
        >
          <img src={Cliente1}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Santa Fé do Sul - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
            mt:"6em"
          }}
        >
          <img src={Cliente2}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Santa Fé do Sul - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
            mt:{ xs:"0em" , md:"6em" }
          }}
        >
          <img src={Cliente7}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Três Lagoas - MS
          </Typography>
        </Grid> 
        <Grid
          item xs={6} md={3}
          sx={{
            mt:{ xs:"0em" , md:"8.5em" }
          }}
        >
          <img src={Cliente4}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Guaraçai - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
          }}
        >
          <img src={Cliente11}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Aparecida do Taboado - MS
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
          }}
        >
          <img src={Cliente10}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Santa Fé do Sul - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
          }}
        >
          <img src={Cliente9}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Mendonça - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
          }}
        >
          <img src={Cliente3}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Três Fronteiras - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
              // mb: {xs: "5em"},
          }}
        >
          <img src={Cliente5}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Jales - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
            // mb: {xs: "5em"},
          }}
        >
          <img src={Cliente6}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Três Lagoas - SP
          </Typography>
        </Grid>
        <Grid
          item xs={6} md={3}
          sx={{
            mb: {xs: "5em"},
          }}
        >
          <img src={Cliente8}/>
          <Typography
            sx={{
              fontSize:"0.8em",
              color:"#515554"
            }}
          >
            Santa Fé do Sul - SP
          </Typography>
        </Grid>
      </Grid>
    </Container>
    </Box>
  );
}

export default Client;
