import { Heading, Stack, Text } from "@chakra-ui/react";

const CSDetailContent = () => {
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
        <Text>
          The main objective of the website was to provide a user-friendly and
          informative experience for potential clients, including information
          about the center &apos;s services, staff, and success rates.
          Additionally, the website needed to have a clear call to action for
          potential clients to contact the center for help.
        </Text>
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
        <Text>
          The website&apos;s design was kept clean and modern, with a focus on
          showcasing the services and resources offered by Cafric International.
          Clear navigation was implemented to make it easy for users to find the
          information they need. A self-assessment tool for substance abuse was
          added to the website, allowing users to evaluate their substance use
          and determine their level of risk. The website includes several key
          sections: Services: This section provides detailed information about
          the various treatment programs and services offered by Cafric
          International. Resources: This section provides a wide range of
          resources, including articles, videos, and links to relevant
          organizations and support groups, to support individuals and families
          affected by addiction. A self-assessment tool for substance abuse was
          added to the website, allowing users to evaluate their substance use
          and determine their level of risk.
        </Text>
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
        <Text>
          The website has been successful in increasing awareness of the
          center&apos;s services and making it easy for potential clients to
          learn more about the program and how to get help. The website has
          received positive feedback from both potential clients and staff
          members, and has led to an increase in the number of clients seeking
          help at the center. The website has also helped to improve the
          center&apos;s reputation and credibility, as it presents a
          professional and informative image to the public. Overall, the website
          has been a valuable asset in helping the center to achieve its mission
          of providing drug and alcohol addiction treatment services to those in
          need.
        </Text>
      </Stack>
    </Stack>
  );
};

export default CSDetailContent;
