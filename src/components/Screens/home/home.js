import * as React from 'react';
import { Grid, Typography, Container } from '@mui/material';
import imagem from '../../img/imagem'
import { Link,  } from "react-scroll";

import { ButtonNavBar } from '../../navBar/styles';

const Home = ({ id }) => {

    const date = new Date();

    const currentYear = date.getFullYear() - 1997;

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
                    heigth:"100vh",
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
                             fontSize: { xs:"1em" , md:"1em"}, 
                             color: "white" 
                        }}
                    >
                        Digital Software Solutions
                    </Typography>
                    <Container>
                        <Typography
                            sx={{
                                fontSize: { xs:"0.4em" , md:"0.5em"},
                                color: "white",
                                textAlign: { xs: "justify" , md:"justify"},
                                p: {xs:"2em" , md:"0em"},
                            }}
                        >
                            A empresa Digital Software
                            Solutions está integrada no
                            mercado de automação comercial
                            atuando com o desenvolvimento
                            e suporte do sistema OMEGA
                            o qual está no mercado 
                            a {currentYear} anos automatizando negócios
                            direcionados aos eixos comerciais
                            de varejo, mercados e frigoríficos.
                        </Typography>
                    </Container>
                    <ButtonNavBar
                        variant='outlined'
                        sx={{
                            color: "white",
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
                            SAIBA MAIS
                        </Link>
                    </ButtonNavBar>
                </Grid>
            </Grid>
        </>
    );
}

export default Home;
