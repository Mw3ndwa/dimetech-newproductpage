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

  components: {
    Heading: {
      baseStyle: {
        fontFamily: "Oxanium",
        color: "brand.main",
      },
    },
  },

  colors: {
    brand: {
      main: "#09114A",
      secondary: "#2A2D7E",
      gray: "#F5F5F5",
      red: "#aa1e22",
      white: "#fff",
      black: "#000",
      mainGradient: "linear-gradient(to right, #f40c33 0%, #1b02ff 100%)",

      secondaryGradient: "linear-gradient(to right, #25277a 0%, #2A2D7E 100%)",
    },
  },
});
