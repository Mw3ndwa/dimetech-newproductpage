import { CMS_ASSETS_URL, CMS_URL } from "@/config";
import { getAssetUrl } from "@/utils/functions";
import ArrowRightIcon from "@/utils/icons/ArrowRightIcon";
import { Flex, Heading, Image, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

interface SingleServiceSidebar {
  slug: string;
  title: string;
  display_image_in_cards: string;
  date_created: string;
}

const ServiceSideBar = async ({ slug }: { slug: string }) => {
  const data = await getOtherServices(slug);

  if (!data) return null;

  return (
    <>
      <Heading fontSize="2xl" color="brand.red">
        Other services
      </Heading>

      {data.map((item) => (
        <Link href={`/services/${item.slug}`} key={item.slug}>
          <Flex
            align="center"
            bg="brand.white"
            justify="space-between"
            cursor="pointer"
            transition="all .3s ease-in-out"
            p={3}
            borderRadius="md"
            _hover={{
              bg: "brand.main",
              color: "brand.white",
            }}
          >
            <Stack>
              <Image
                src={getAssetUrl(item.display_image_in_cards)}
                alt="bespoke"
                boxSize="100px"
                objectFit="cover"
              />
              <Text fontWeight="semibold" fontSize="xl">
                {item.title}
              </Text>
            </Stack>

            <ArrowRightIcon boxSize={8} transform="rotate(-45deg)" />
          </Flex>
        </Link>
      ))}
    </>
  );
};

export default ServiceSideBar;

async function getOtherServices(slug: string) {
  try {
    let url = `${CMS_URL}/items/services?filter[slug][_neq]=${slug}&_limit=3`;

    const res = await fetch(url, {
      cache: "no-cache",
    });

    const data: { data: SingleServiceSidebar[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
