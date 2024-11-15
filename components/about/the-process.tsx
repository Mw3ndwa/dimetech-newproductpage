import { marginX } from "@/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import HeaderTag from "../common/header-tag";

const TheProcess = () => {
  return (
    <Stack gap={4} mb="6rem">
      <HeaderTag tag="Our Process" heading="How we get it done" />
      <SimpleGrid mx={marginX} columns={{ base: 1, md: 3 }} gap={8}>
        {howWeGetItDoneData.map((item, i) => (
          <Stack key={i} align="center" textAlign="center">
            <Image
              src={`/about/${item.icon}`}
              alt={item.title}
              width={150}
              height={150}
            />
            <Heading>{item.title}</Heading>
            <Text>{item.description}</Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default TheProcess;

const howWeGetItDoneData = [
  {
    icon: "research.png",
    title: "Research",
    description:
      "Data driven analysis on your company's position, market, and client's needs.",
  },
  {
    icon: "reflect.png",
    title: "Reflect",
    description:
      "Visualise strategies to establish an action plan and specific solutions.",
  },
  {
    icon: "create.png",
    title: "Create",
    description:
      "Apply relevant KPIs and defined milestones to ensure smooth implementation and performance.",
  },
];
