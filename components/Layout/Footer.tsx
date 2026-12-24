import React from "react";
import styled from "@emotion/styled";
import dynamic from "next/dynamic";
import github from "react-useanimations/lib/github";
import linkedin from "react-useanimations/lib/linkedin";
import { handleNavAwayClick } from "@utils/helpers";

const UseAnimations = dynamic(() => import("react-useanimations"), {
  ssr: false,
});

const FOTO_URL = "https://the.fotoapp.co/hallcon";

const StyledFooter = styled.footer`
  width: 100%;
  height: 100px;
  margin-top: auto;
  display: flex;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  background: #152427;
`;

const IconLink = styled.a`
  display: flex;
  color: white;

  svg {
    transition: transform 0.2s ease;
  }

  &:hover svg,
  &:focus-visible svg {
    transform: scale(1.1);
  }
`;

const CameraIcon = () => (
  <svg
    width={56}
    height={56}
    viewBox="-4 -4 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

export const Footer = () => (
  <StyledFooter>
    <UseAnimations
      onClick={handleNavAwayClick("https://github.com/connorpawar/")}
      animation={github}
      size={56}
      strokeColor="white"
      style={{ padding: 100 }}
    />
    <UseAnimations
      onClick={handleNavAwayClick("https://www.linkedin.com/in/connorpawar/")}
      animation={linkedin}
      size={56}
      strokeColor="white"
      style={{ padding: 100 }}
    />
    <IconLink href={FOTO_URL} aria-label="Photos on Foto">
      <CameraIcon />
    </IconLink>
  </StyledFooter>
);
