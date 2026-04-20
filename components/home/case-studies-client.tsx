"use client";

import CaseStudiesSection from "@/components/home/case-study";
import { CaseStudy } from "@/types";

interface Props {
  case_studies: CaseStudy[];
}

export default function CaseStudiesClient({ case_studies }: Props) {
  return <CaseStudiesSection case_studies={case_studies} />;
}