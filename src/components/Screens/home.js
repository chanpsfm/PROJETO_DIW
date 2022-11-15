import * as React from 'react';
import { Button, Grid, Typography, Container, Box } from '@mui/material';
import imagem from '../img/imagem'
import { Link, animateScroll as scroll } from "react-scroll";

const Home = ({ id }) => {
    return (
        <>
            <Grid
                id={id}
                container spacing={2}
                sx={{
                    backgroundImage: `url(${imagem})`,
                    backgroundSize: "cover",
                    m:"0em",
                    width:"100%",
                    p:"0em",
                    mt:"-1em"
                }}
            >
                <Grid
                    item xs={12}
                    sx={{
                        mt: "4.1em",
                        textAlign: "center",
                        fontSize: "3.125em",
                        backgroundPosition: "left",
                        pb:"4em"
                    }}
                >
                    <Typography 
                        sx={{
                             fontSize: { xs:"1em" , md:"1.5em"}, 
                             color: "white" 
                        }}
                    >
                        Digital software solutions
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: { xs:"0.4em" , md:"0.5em"},
                            color: "white",
                            textAlign: { xs: "justify" , md:"center"},
                            p: {xs:"1em" , md:"0em"}
                        }}
                    >
                        A empresa Digital Software
                        Solutions está integrada no
                        mercado de automação comercial
                        atuando com o desenvolvimento
                        e suporte do sistema OMEGA
                        o qual está no mercado a
                        xx anos automatizando negócios
                        direcionados aos eixos comerciais
                        de varejo, mercados e frigoríficos.
                    </Typography>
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
                                mt: { xs: "6em", md: "6em" },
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
            </Grid>
        </>
    );
}

export default Home;
