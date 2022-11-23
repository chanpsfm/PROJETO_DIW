import * as React from 'react';
import { Box, Grid, Typography, Container } from '@mui/material';

const ContentBox = ( {id} ) => {

return (
    <Box
        sx={{
                backgroundColor:"#fffefe",
                py:"4em"
            }}
        id={id} 
    >
        <Typography 
            sx={{
                fontSize:"2em",
                fontWeight:"bold",
                color:"#921612",
                textAlign:"center",
                mb:"1em"
            }}
        >
            Como trabalhamos
        </Typography>
        <Container>
            <Grid 
                container
                spacing={2}
                justifyContent="center"
                sx={{
                    textAlign:"center",
                    p: {xs:"5em", md:"0em"},
                }}
            >
                <Grid
                    item xs={12} md={3}
                    sx={{
                        color:"black",
                        mt:"1em",
                        mr:"1em",
                        borderRadius:"2em",
                        transition:"0.5s",
                        '&:hover':{
                            transition:"0.5s",
                            boxShadow: "rgba(0, 0, 0, 0.25) 0px 25px 50px -12px",
                            transform: "translateX(-8px) translateY(-8px)",
                        },
                        boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
                        cursor:"pointer"
                    }}
                >
                    <Typography 
                        sx={{
                            fontSize:"1.5em",
                            color:"#d1201a",
                            fontWeight:"bold"
                        }}
                    >
                        Emissão de nota Fiscal
                    </Typography>
                    <Typography 
                        sx={{ 
                            textAlign:"justify",
                            mr:"1.3em",
                            mt:"1em",
                            pb:"1em",
                            color:"#515554"
                        }}
                    >
                        No sistema OMEGA,
                        você pode emitir NF-e e NFC-e itens essenciais 
                        para a contabilidade e prestação de contas ao governo. 
                        A funcionalidade é integrada ao cadastro de clientes, 
                        facilitando o preenchimento das notas no ato da venda. 
                        Com o sistema, você consegue armazenar os arquivos.
                    </Typography>
                </Grid>
                <Grid
                    item xs={12} md={3}
                    sx={{
                        color:"black",
                        mt:"1em",
                        borderRadius:"2em",
                        transition:"1s",
                        '&:hover':{
                            transition:"1s",
                            boxShadow: "rgba(0, 0, 0, 0.25) 0px 25px 50px -12px",
                            transform: "translateX(-8px) translateY(-8px)",
                        },
                        boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
                        cursor:"pointer"
                    }}
                >
                    <Typography 
                        sx={{
                            fontSize:"1.5em", 
                            color:"#d1201a",
                            fontWeight:"bold"
                        }}
                    >
                        PDV (Ponto De Venda)
                    </Typography> 
                    <Typography 
                        sx={{ 
                            textAlign:"justify",
                            mr:"1.3em",
                            mt:"1em",
                            pb:"1em",
                            color:"#515554"
                        }}
                    >
                        A agilidade no atendimento ao cliente
                        na frente de caixa é um diferencial nos negócios.
                        Com o OMEGA, você conta com um sistema 
                        de frente de caixa moderno, que emite notas
                        fiscais e recibos em instantes, trazendo 
                        qualidade no atendimento ao cliente.
                    </Typography>
                </Grid>
                <Grid
                    item xs={12} md={3}
                    sx={{
                        color:"black",
                        mt:"1em",
                        ml:"1em",
                        borderRadius:"2em",
                        transition:"1s",
                        '&:hover':{
                            transition:"1s",
                            boxShadow: "rgba(0, 0, 0, 0.25) 0px 25px 50px -12px",
                            transform: "translateX(-8px) translateY(-8px)",
                        },
                        boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
                        cursor:"pointer"
                    }}
                >
                    <Typography 
                        sx={{
                            fontSize:"1.5em", 
                            fontWeight:"bold",
                            color:"#d1201a",
                        }}
                    >
                        Controle de Estoque
                    </Typography>
                    <Typography
                        sx={{ 
                            textAlign:"justify",
                            mr:"1.3em",
                            mt:"1em",
                            color:"#515554",
                            pb:"1em",
                        }}
                    >
                        Com o OMEGA você pode administrar 
                        a entrada e saída de mercadorias,
                        sua rotatividade e gerar relatórios
                        que permitem identificar quais são
                        os itens mais vendidos e quais permanecem
                        mais tempo em estoque, facilitando a 
                        criação de promoções em seu estabelecimento.
                    </Typography>
                </Grid>
            </Grid>
        </Container>
    </Box>
  );
}

export default ContentBox;
