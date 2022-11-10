import * as React from 'react';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link, keyframes, } from '@mui/material';

const Whatsapp = () => {
  
  const shadowPopWhatsapp = keyframes`
  0% {
      -webkit-box-shadow: 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e;
              box-shadow: 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e, 0 0 #3e3e3e;
      -webkit-transform: translateX(0) translateY(0);
              transform: translateX(0) translateY(0);
  }
  100% {
      -webkit-box-shadow: rgba(0, 0, 0, 0.25) 0px 25px 50px -12px;
      box-shadow: rgba(0, 0, 0, 0.25) 0px 25px 50px -12px;
      -webkit-transform: translateX(-8px) translateY(-8px);
              transform: translateX(-8px) translateY(-8px);
  }
  
  `;
  return (
    <>
        <Link href="http://api.whatsapp.com/send?1=pt_BR&phone=17997917316" target={"_blank"}> 
            <WhatsAppIcon 
            sx={{
                position: "sticky",
                zIndex:"100",
                top:{ xs:"14.5em" , lg:"16em"},
                left:"45em",
                fontSize:"2.5em",
                color:"white",
                backgroundColor:"#50B942",
                border:"solid 4px transparent",
                borderRadius:"5em",
                '&:hover': {
                  animation:`${shadowPopWhatsapp} 0.6s both`
                },
                }}
            >
            </WhatsAppIcon>
        </Link>
    </>
  );
}

export default Whatsapp;
