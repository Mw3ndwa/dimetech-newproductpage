import { getProcessData } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import HeaderTag from "../common/header-tag";
import { getAssetUrl } from "@/utils/functions";

const TheProcess = async () => {
  const data = await getProcessData();

  if (!data) return null;
  return (
    <Stack gap={4} mb="6rem">
      <HeaderTag tag="Our Process" heading="How we get it done" />
      <SimpleGrid mx={marginX} columns={{ base: 1, md: 3 }} gap={8}>
        {data.map((item, i) => (
          <Stack key={i} align="center" textAlign="center">
            <Image
              src={getAssetUrl(item.icon)}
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
