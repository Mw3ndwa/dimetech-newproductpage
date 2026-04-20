"use client";
import React from "react";
import { Product } from "@/types";
import { marginX } from "@/utils/constants";
import { CustomButton } from "../common";
import {
  Box,
  Grid,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import ProductCard from "./product-card";
import PartnerCard from "./partner-card";

interface Props {
  products: Product[];
}

const SectionLabel = ({ text }: { text: string }) => (
  <Box
    w="fit-content"
    bg="brand.mainGradient"
    color="white"
    fontSize="sm"
    fontWeight="bold"
    px={6}
    py={2}
    borderRadius="full"
    letterSpacing="wide"
  >
    {text}
  </Box>
);
const AnimatedStat = ({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const step = (value / duration) * 16;
          const timer = setInterval(() => {
            start += step;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(parseFloat(start.toFixed(1)));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref}>
      <Stack align="center" textAlign="center" spacing={3}>
        <Text
          fontSize="4xl"
          fontWeight="bold"
          bgGradient="linear(to-r, pink.300, purple.300)"
          bgClip="text"
        >
          {count}{suffix}
        </Text>
        <Text color="whiteAlpha.800" fontSize="sm">
          {label}
        </Text>
      </Stack>
    </div>
  );
};
const ProductsListing = ({ products }: Props) => {
  const flagship = products.filter((p) => p.type === "product");
  const partners = products.filter((p) => p.type === "patner");

  return (
    <Box marginX={marginX} my="8rem">
      {/* Flagship Products */}
      <Stack mb={32} spacing={16}>
        <Stack align="center" textAlign="center" spacing={6}>
          <SectionLabel text="Our Products" />
          <Heading color="brand.main" fontSize={{ base: "2xl", md: "4xl" }}>
            Flagship Solutions
          </Heading>
          <Text color="gray.600" maxW="600px" fontSize="lg" lineHeight={1.8}>
            Custom-built platforms designed to solve real business challenges
          </Text>
        </Stack>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={12}>
          {flagship.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </SimpleGrid>
      </Stack>

  {/* Stats Bar */}
<Grid
  templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
  bg="brand.main"
  borderRadius="xl"
  p={{ base: 10, md: 16 }}
  mb={32}
  gap={8}
>
  {[
    { value: 10, suffix: "+", label: "Years Experience" },
    { value: 3, suffix: "", label: "Products" },
    { value: 50, suffix: "K+", label: "Active Users" },
    { value: 99.9, suffix: "%", label: "Uptime" },
  ].map((stat, i) => (
    <AnimatedStat key={i} {...stat} />
  ))}
</Grid>

      {/* Strategic Partners */}
      <Stack mb={32} spacing={16}>
        <Stack align="center" textAlign="center" spacing={6}>
          <SectionLabel text="Strategic Partners" />
          <Heading color="brand.main" fontSize={{ base: "2xl", md: "4xl" }}>
            Powering Africa&apos;s Tech Ecosystem
          </Heading>
          <Text color="gray.600" maxW="600px" fontSize="lg" lineHeight={1.8}>
            Collaborating with innovative organizations for lasting impact
          </Text>
        </Stack>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12}>
          {partners.map((partner) => (
            <PartnerCard key={partner.id} {...partner} />
          ))}
        </SimpleGrid>
      </Stack>

     {/* Why Choose Dimetech */}
<Stack mb={32} spacing={16}>
  <Stack align="center" textAlign="center" spacing={6}>
    <SectionLabel text="Why Choose Us" />
    <Heading color="brand.main" fontSize={{ base: "2xl", md: "4xl" }}>
      Why Choose Dimetech
    </Heading>
    <Text color="gray.600" fontSize="lg" lineHeight={1.8}>
      Excellence in software development, proven by results
    </Text>
  </Stack>
  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={12}>
    {[
      { title: "Secure & Scalable", desc: "Enterprise-grade architecture that grows with your business", grad: "linear(to-r, pink.500, purple.500)", icon: "🔒" },
      { title: "Custom Built", desc: "Tailored solutions, not generic templates", grad: "linear(to-r, purple.500, blue.600)", icon: "⚙️" },
      { title: "24/7 Support", desc: "Continuous maintenance and technical support for all our products", grad: "linear(to-r, blue.600, brand.main)", icon: "🛡️" },
    ].map((item, i) => (
      <Stack
        key={i}
        p={10}
        borderRadius="2xl"
        border="2px solid"
        borderColor="gray.100"
        transition="all 0.3s ease-in-out"
        spacing={6}
        _hover={{
          transform: "translateY(-8px)",
          boxShadow: "2xl",
          borderColor: "purple.200",
        }}
      >
        <Box
          w="60px"
          h="60px"
          borderRadius="xl"
          bgGradient={item.grad}
          display="flex"
          alignItems="center"
          justifyContent="center"
          fontSize="2xl"
        >
          {item.icon}
        </Box>
        <Heading
          as="h3"
          fontSize="xl"
          bgGradient={item.grad}
          bgClip="text"
        >
          {item.title}
        </Heading>
        <Text color="gray.500" fontSize="sm" lineHeight={1.8}>
          {item.desc}
        </Text>
      </Stack>
    ))}
  </SimpleGrid>
</Stack>

      {/* CTA */}
      <Stack
        align="center"
        textAlign="center"
        bgGradient="linear(to-br, brand.main, blue.800)"
        borderRadius="2xl"
        p={{ base: 16, md: 24 }}
        spacing={8}
        mb={8}
      >
        <Heading color="white" fontSize={{ base: "2xl", md: "4xl" }}>
          Ready to Transform Your Business?
        </Heading>
        <Text color="whiteAlpha.800" fontSize={{ base: "md", md: "xl" }}>
          Let&apos;s create a solution that drives real results
        </Text>
      <CustomButton
  text="Get Started Today"
  link="https://crm.dimetechgroup.com"
  fontSize="xl"
  px={14}
  py={8}
  borderRadius="full"
/>
      </Stack>
    </Box>
  );
};

export default ProductsListing;