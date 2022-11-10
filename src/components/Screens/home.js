import * as React from 'react';
import { Button, Grid, Typography, Container, Box } from '@mui/material';
import imagem from '../img/imagem'
import { Link, animateScroll as scroll } from "react-scroll";

const Home = ({ id }) => {
    return (
        <Box id={id}>
            <Grid
                container spacing={2}
                sx={{
                    backgroundImage: `url(${imagem})`,
                    backgroundSize: "cover"
                }}
            >
                <Grid
                    item xs={10} md={12}
                    sx={{
                        height: "12.5em",
                        mt: "4em",
                        textAlign: "center",
                        fontSize: "3.125em",
                        backgroundPosition: "left",
                        ml: { xs: '1em', md: '0em' }
                    }}
                >
                    <Typography sx={{ fontSize: "1.5em", color: "white" }}>
                        Digital software solutions
                    </Typography>
                </Grid>
                <Container>
                    <Grid
                        item xs={12}
                        sx={{
                            height: "12.5em",
                            mt: { xs: '-15em', md: '-29em' },
                            mb: "2em",
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: "1.3em",
                                color: "white",
                                textAlign: "center",
                                ml: { xs: '1em', md: '0em' }
                            }}
                        >
                            A Digital é uma empresa de desenvolvimento
                            de sistemas voltados a área de automação comercial,
                            que auxilia na organização da sua empresa 
                        </Typography>
                    </Grid>
                    <Grid
                        item xs={12}
                        sx={{
                            textAlign:"center",
                            mt:{ xs: '-5em', md: '-10em' }
                        }}
                    >
                        <Link
                            activeClass="active"
                            to="company"
                            spy={true}
                            smooth={true}
                            offset={-70}
                            duration={500}
                        >
                            <Button
                                variant='outlined'
                                sx={{
                                    color: "white",
                                    mt: "1em",
                                    borderColor: "white",
                                    transition: "0.5s",
                                    '&:hover': {
                                        color: "white",
                                        backgroundColor: "#d1201a",
                                        border: "1px solid red",
                                        transition: "0.5s"
                                    },
                                    width: "10.625em"
                                }}
                            >
                                Saiba mais
                            </Button>
                        </Link>
                    </Grid>
                </Container>
            </Grid>
        </Box>
    );
}

export default Home;
