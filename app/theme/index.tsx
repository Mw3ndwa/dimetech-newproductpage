import { extendTheme } from "@chakra-ui/react";
// import { Playfair_Display } from "next/font/google";
// const playfair = Playfair_Display({
//   weight: ["600", "700", "800", "900"],
//   subsets: ["latin"],
// });

export const theme = extendTheme({
  // fonts: {
  //   heading: playfair.style.fontFamily,
  // },

  colors: {
    brand: {
      main: "#09114A",
      secondary: "#2A2D7E",
      red: "#aa1e22",
      white: "#fff",
      black: "#000",
    },
  },
});
