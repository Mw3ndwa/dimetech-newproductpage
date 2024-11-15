import { extendTheme } from "@chakra-ui/react";
import { Oxanium } from "next/font/google";
import { withProse } from "@nikolovlazar/chakra-ui-prose";

const oxanium = Oxanium({ subsets: ["latin"] });

export const theme = extendTheme(
  {
    fonts: {
      heading: oxanium.style.fontFamily,
      body: oxanium.style.fontFamily,
    },
    semanticTokens: {
      colors: {
        primary: "primary.500",
        secondary: "secondary.500",
      },
    },

    components: {
      Heading: {
        baseStyle: {
          color: "brand.main",
          fontWeight: "600",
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

        secondaryGradient:
          "linear-gradient(to right, #25277a 0%, #2A2D7E 100%)",
      },
      primary: {
        100: "#CAD2F5",
        200: "#99A7EC",
        300: "#5E6EC8",
        400: "#313F92",
        500: "#09114A",
        600: "#060C3F",
        700: "#040935",
        800: "#02062A",
        900: "#010423",
      },
      secondary: {
        "100": "#FADED1",
        "200": "#F6B8A5",
        "300": "#E58474",
        "400": "#CC554E",
        "500": "#AA1E22",
        "600": "#921524",
        "700": "#7A0F25",
        "800": "#620923",
        "900": "#510522",
      },
    },
  },
  withProse()
);
