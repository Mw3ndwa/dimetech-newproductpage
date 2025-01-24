import { CommonHero, RenderContent } from "@/components/common";
import { getTerms } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Box } from "@chakra-ui/react";
import React from "react";

const TermsAndConditions = async () => {
  const data = await getTerms();

  if (!data) return null;
  return (
    <>
      <CommonHero title="Terms and Conditions" />

      <Box mx={marginX} my="2rem">
        <RenderContent content={data.content} />
      </Box>
    </>
  );
};

export default TermsAndConditions;
