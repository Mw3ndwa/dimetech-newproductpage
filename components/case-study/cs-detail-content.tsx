import { Heading, Stack, Text } from "@chakra-ui/react";

interface Props {
  challenge: string;
  solution: string;
  result: string;
}

const CSDetailContent = ({ challenge, solution, result }: Props) => {
  return (
    <Stack my="4rem" gap={10}>
      <Stack>
        <Heading
          as="h3"
          textAlign="center"
          fontSize="3xl"
          textTransform="capitalize"
        >
          The Challenge
        </Heading>
        <Text>{challenge}</Text>
      </Stack>
      <Stack>
        <Heading
          as="h3"
          textAlign="center"
          fontSize="3xl"
          textTransform="capitalize"
        >
          The Solution
        </Heading>
        <Text>{solution}</Text>
      </Stack>
      <Stack>
        <Heading
          as="h3"
          textAlign="center"
          fontSize="3xl"
          textTransform="capitalize"
        >
          The Result
        </Heading>
        <Text>{result}</Text>
      </Stack>
    </Stack>
  );
};

export default CSDetailContent;
