import { marginX } from "@/app/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AnimatedCounter } from "../common/animated-counter";

const stats = [
  {
    stat: 10,
    label: "Years of Experience",
  },
  {
    stat: 250,
    label: "Projects",
  },
  {
    stat: 100,
    label: "Clients",
  },
];

const OurStats = () => {
  return (
    <Box marginX={marginX} my={{ base: "3rem", sm: "6rem" }}>
      <SimpleGrid
        bg="brand.mainGradient"
        py="4.5rem"
        borderRadius="2xl"
        columns={{ base: 1, sm: 2, md: 3 }}
      >
        {stats.map((stat, i) => (
          <Stack key={i} align="center">
            <Heading color="brand.white" fontSize="4rem">
              <AnimatedCounter from={0} to={stat.stat} /> +
            </Heading>
            <Text fontSize="xl" fontWeight="semibold" color="brand.white">
              {stat.label}
            </Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default OurStats;
