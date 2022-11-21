import { styled } from "@mui/material";
import { Trolley } from "../icons-svg/trolley";
import { Retail } from "../icons-svg/retail";
import { Cow } from "../icons-svg/cow";
import { FacebookIcon } from "../icons-svg/facebook";
import { InstagramIcon } from "../icons-svg/instagram";
import { WhatsappIcon } from "../icons-svg/whatsapp";
import { MapPinIcon } from "../icons-svg/mapPin";

export const Trolleys = styled(Trolley)`
  cursor: pointer;
  width: 3.5em;
  height: 3.5em;
  color: #d1201a;
  transition: 0.5s;
  &:hover {
    transition: 0.5s;
    color: #921612;
  }
  `
;
export const Retails = styled(Retail)`
  cursor: pointer;
  width: 3.5em;
  height: 3.5em;
  color: #d1201a;
  transition: 0.5s;
  &:hover {
    transition: 0.5s;
    color: #921612;
  }
  `
;
export const Cows = styled(Cow)`
  cursor: pointer;
  width: 3.5em;
  height: 3.5em;
  color: #d1201a;
  transition: 0.5s;
  &:hover {
    transition: 0.5s;
    color: #921612;
  }
  `
;

export const Facebook = styled(FacebookIcon)`
cursor: pointer;
width: 0.8em;
height: 0.8em;
color: white;
transition: 0.5s;
&:hover {
  transition: 0.5s;
  color:#1873eb;
}
`
;

export const Instagram = styled(InstagramIcon)`
cursor: pointer;
width:0.8em;
height: 0.8em;
color: white;
transition: 0.5s;
&:hover {
  transition: 0.5s;
  color:#d52269;
}
`
;

export const WhatsApp = styled(WhatsappIcon)`
cursor: pointer;
width: 0.8em;
height:0.8em;
color: white;
transition: 0.5s;
&:hover {
  transition: 0.5s;
  color:#49c354;
}
`
;

export const MapPin = styled(MapPinIcon)`
cursor: pointer;
width: 0.8em;
height: 0.8em;
color: white;
&:hover {
  transition: 0.5s;
  color:#921612;
}
`
;

