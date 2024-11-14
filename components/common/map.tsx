import { Box, BoxProps } from "@chakra-ui/react";

interface Props {
  h?: BoxProps["h"];
}

const Map = ({ h = "50vh" }: Props) => {
  return (
    <Box h={h}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.680888248516!2d36.758733899999996!3d-1.3681512999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1732a072adb5%3A0x64b65786594e68da!2sDimetech%20Group!5e0!3m2!1ssw!2ske!4v1704367509031!5m2!1ssw!2ske"
        width="100%"
        height="100%"
        style={{
          border: "none",
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </Box>
  );
};

export default Map;
