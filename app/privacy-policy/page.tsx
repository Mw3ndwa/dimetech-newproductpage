import { CommonHero, RenderContent } from "@/components/common";
import { getPrivacyPolicy } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Box } from "@chakra-ui/react";

const PrivacyPolicy = async () => {
  const data = await getPrivacyPolicy();

  if (!data) return null;
  return (
    <>
      <CommonHero title="Privacy Policy" />

      <Box mx={marginX} my="2rem">
        <RenderContent content={data.content} />
      </Box>
    </>
  );
};

export default PrivacyPolicy;
