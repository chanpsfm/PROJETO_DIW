import * as React from 'react';
import { Grid, Typography, Button, Container, Box } from '@mui/material';

import { Link, animateScroll as scroll } from "react-scroll";

import Omega from '../../img/OMEGA';

const Information2 = () => {
  return (
    <Box
        sx={{
            backgroundColor:"#f8f9fa",
            pt:"2em"
        }}
    >
    <Container>
        <Grid 
            container spacing={2}
            sx={{
                mt:"2em"
            }}
            >
                <Grid 
                    item xs={12} md={5}
                    sx={{
                        pb:{xs:"2em" , md:"0em"}
                    }}
                >
                    <Typography 
                        sx={{
                            fontSize:"2em",
                            textAlign:"justify",
                            fontWeight:"bold",
                            color:"#921612",
                        }}
                    > 
                        Um pouco do que fazemos
                    </Typography>
                    <Typography
                            sx={{
                                fontSize:"1.2em",
                                textAlign:"justify",
                                mb:"1em",
                                color:"#515554",
                                mt:{xs:"0em" , md:"1em"}
                            }}
                        >
                            A aplicação do OMEGA inclui 
                            vários módulos que possuem diversas funcionalidades, desde o gerenciamento administrativo 
                            e fiscal, com a emissão de notas fiscais, boletos,
                            controle de compras, controle financeiro, 
                            cadastro de produtos cadastro de fornecedores,
                            ao controle de vendas e gestão do estoque.
                        </Typography>
                        <Link
                            activeClass="active"
                            to="product"
                            spy={true}
                            smooth={true}
                            offset={-70}
                            duration={500}
                        >
                            <Button 
                                variant='outlined'
                                sx={{
                                    color:"#d1201a",
                                    mt:"1em",
                                    borderColor:"#d1201a",
                                    transition:"0.5s",
                                    '&:hover': {
                                        color:"white",
                                        backgroundColor:"#d1201a",
                                        border:"1px solid red",
                                        transition:"0.5s"
                                    },
                                    width:"10.625em"
                                }}
                                >
                                    ver mais
                            </Button>
                        </Link>
                </Grid>
                <Grid
                    item xs={12} md={7} 
                    sx={{
                        textAlign:"center",
                        fontWeight:"bold",
                        fontSize:"3em",
                        mt:"1.1em",
                        pb:"2em"
                    }}
                >
                    <Box>
                        <img src={Omega}/>
                    </Box>
                </Grid>
        </Grid>
     </Container>
    </Box>
  );
}

export default Information2;
