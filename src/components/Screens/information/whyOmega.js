import { Grid, Typography, Container, Box } from '@mui/material';


import Lottie from 'react-lottie'
import graphicAnimation from '../../animations/graphicAnimation.json';
import userAnimation from '../../animations/userAnimation.json';

const WhyOmega = () => {

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: graphicAnimation,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid slice"
        }
      };

    return (
        <Box 
            sx={{
                backgroundColor:"#f8f9fa",
            }}
        >
            <Container>
                <Grid container spacing={3}>
                    <Grid
                        item xs={12} md={6}
                    >
                         <Lottie 
                            options={defaultOptions}
                        />
                    </Grid> 
                    <Grid 
                        item xs={12} md={5}
                        sx={{
                            mt:"2em",
                        }}
                    >
                        <Typography 
                            sx={{
                                fontSize:"2em",
                                textAlign:"justify",
                                fontWeight:"bold",
                                color:"#921612",
                                mt:{xs:"0em" , md:"2.3em"},
                            }}
                        > 
                            Por que usar?
                        </Typography>
                        <Typography
                                sx={{
                                    textAlign:"justify",
                                    fontSize:"1.3em",
                                    mb:"3em",
                                    color:"#515554",
                                    mt:{xs:"0em" , md:"1em"},
                                }}
                            >
                                A utilização do sistema OMEGA trás benefícos como a redução de
                                custos, melhoria de produtividade, melhoria na estrutura organizacional,
                                otimização, melhoria na adaptação, redução de burocrácia
                            </Typography>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
export default WhyOmega;