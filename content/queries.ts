import { CMS_URL } from "@/config";
import { CaseStudiesType, ServiceHero, ServiceTab } from "@/types";

export async function getServicesHeroData(): Promise<ServiceHero | null> {
  try {
    const res = await fetch(CMS_URL + "/services_hero", { cache: "no-store" });

    if (!res.ok) {
      throw new Error("Error fetching data");
    }

    const data: { data: ServiceHero } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching services hero data", error);
    return null;
  }
}

export async function getServicesData(): Promise<ServiceTab[] | null> {
  try {
    const res = await fetch(CMS_URL + "/service_tabs", { cache: "no-store" });
    const data: { data: ServiceTab[] } = await res.json();

    if (!res.ok) {
      throw new Error("Error fetching data");
    }

    return data.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getCaseStudies(): Promise<CaseStudiesType[] | null> {
  let url = `${CMS_URL}items/case_studies`;

  try {
    const res = await fetch(url, {
      cache: "no-cache",
    });

    if (!res.ok) {
      throw new Error("Error fetching data");
    }

    const data: { data: CaseStudiesType[] } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching case studies data", error);
    return null;
  }
}
