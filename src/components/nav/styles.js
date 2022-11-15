import { Button } from "@mui/material";
import styled, { css} from "styled-components";


export const ButtonNavBar = styled.button`
  margin-top: 0.6em;
  margin-left: 2em;
  border-radius: 0.5em;
  background: #003554;
  color: white;
  border: 1px solid #003554;
  height: 3.2em;
  width: 13em;
  font-family: "Standard Medium Font Family";
  transition: 0.3s;
  &:hover {
    background: #006494;
    transition: 0.3s;
    border-color: #006494;
    cursor: pointer;
  }
  @media (max-width: 700px) {
    display: none;
  }

  a{
    text-decoration: none;
    color: white;
    font-family: "Standard Medium Font Family";
  }
`;

export const ButtonNavBarActive = styled.button`
  margin-top: 0.6em;
  margin-left: 2em;
  border-radius: 0.5em;
  background: transparent;
  color: white;
  border: 1px solid #ffffff;
  height: 3.2em;
  width: 13em;
  font-family: "Standard Medium Font Family";
  transition: 0.3s;
  &:hover {
    background: #006494;
    transition: 0.3s;
    border-color: #006494;
    cursor: pointer;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 14px 28px,
      rgba(0, 0, 0, 0.22) 0px 10px 10px;
  }
  @media (max-width: 700px) {
    display: none;
  }

  a{
    text-decoration: none;
    color: white;
    font-family: "Standard Medium Font Family";
  }
`;

export const MenuItem = styled.div`
  margin-top: 1.15em;
  font-family: "Standard Bold Font Family";
  text-transform: uppercase;
  cursor: pointer;
  border-bottom: 2px solid rgba(0, 0, 0, 0.0);
  transition: 0.3s;
  &:hover {
    border-color: #ffffff;
    // border-color: #006494;
    transition: 0.5s;
    // color: #006494;
  }
  margin-left: 1em;
  color: white;

  @media (max-width: 700px) {
    display: none;
  }

`;


export const MenuItemActive = styled.div`
  margin-top: 1.1em;
  font-family: "Standard Bold Font Family";
  text-transform: uppercase;
  cursor: pointer;
  // border-bottom: 2px solid #006494;
  border-bottom: 2px solid rgba(0, 0, 0, 0.0);
  transition: 0.3s;
  &:hover {
    border-color: #ffffff;
    transition: 0.5s;
    color: #ffffff;
  }
  margin-left: 1em;

  @media (max-width: 700px) {
    display: none;
  }
`;

export const Logo = styled.img`
  max-width: 180px;
  height: auto;
  width: 6em;
  height: 4em;
  cursor: pointer;
`;

export const NavbarExtendedContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;

  color: white;
  @media (min-width: 700px){
      display:none;
  };
`
export const NavbarLinkExtended = styled.div`
  color:black;
  // font-size: x-large;
  text-decoration: none;
  margin: 10px;
`

export const OpenLinksButton = styled.button`
width: 50px;
height: 50px;
background: none;
border: none;
color: #66666f;
font-size: 3em;
cursor: pointer;
padding: 0;
@media (min-width: 700px) {
  display: none;
}
`;

export const OpenLinksButtonActive = styled(OpenLinksButton)`
color: white;
`;

export const Container = styled.section`
  position: fixed;
  backdrop-filter: blur(3px);
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  background : #003554;
  opacity: 0;
  pointer-events: none;
  transform: translateY(50px);
  transition: 0.3s;

  > svg {
    position: absolute;
    top: 1rem;
    right: 1rem;
    transform: rotate(45deg);
    transition: .3s;
    fill: white;
  }

  nav {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 2rem;
    transform: scale(0.5);
    transition: 0.3s;
  }

  nav a {
    text-decoration: none;
    color: white;
    font-family: "Standard Bold Font Family";
    font-size: 1em
  }

  ${({ isVisible }) => isVisible && css`
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0px);

    > svg {
      transform: rotate(0.5turn);
    }

    nav {
      transform: scale(1.5);
    }
  `}
`;

export const ButtonStyled = styled(Button)`
    width: 10em;
    height: 3em;
    background-color: #0582CA;
    &:hover{
      box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    }
`

