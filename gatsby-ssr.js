import * as React from "react";
import { Script } from "gatsby";

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    // <link
    //   key="rubikFont"
    //   href="https://fonts.googleapis.com/css2?family=Rubik:wght@300..900&display=swap"
    //   rel="stylesheet"
    // />,
    <link
      rel="preload"
      href="/fonts/Rubik-Light.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
    <link
      rel="preload"
      href="/fonts/Rubik-Regular.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
    <link
      rel="preload"
      href="/fonts/Rubik-Medium.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
    <link
      rel="preload"
      href="/fonts/Rubik-SemiBold.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,

    // <script
    //   key="jquery"
    //   src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"
    // />,
  ]);
};
