import { Grid, Typography, Container, Box } from '@mui/material';

import { CarrousselImagesClient } from '../../carousel-images-client';

const OmegaIs = () => {
    return (
        <Box 
            sx={{
                backgroundColor:"#fffefe",
                pb:"4em"
            }}
        >
            <Container>
                <Grid container spacing={3}>
                    <Grid
                        item xs={12} md={5}
                        sx={{
                            mt: "2em",
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: "2em",
                                textAlign: "justify",
                                fontWeight: "bold",
                                color: "#921612",
                                mt: { xs: "0em", md: "1em" },
                            }}
                        >
                            O que faz?
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: "1.3em",
                                textAlign: "justify",
                                color: "#515554",
                                mt: { xs: "1em", md: "1em" },
                            }}
                        >
                            O OMEGA é um sistema que facilita a emissão de notas fiscais, gestão do
                            estoque, além de controlar diversas modalidades de vendas. Possui uma
                            aplicação gerencial que auxilia as empresas no processo de administração do
                            negócio.
                        </Typography>
                    </Grid>
                    <Grid
                        item xs={12} md={6}
                        sx={{
                            textAlign: "center",
                            fontWeight: "bold",
                            mt: "2em",
                        }}
                    >
                        <Box
                            sx={{
                                ml: { xs: "0em", md: "3em" }
                            }}
                        >
                            <CarrousselImagesClient />
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
export default OmegaIs;