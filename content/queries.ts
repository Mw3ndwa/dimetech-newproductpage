import { CMS_URL } from "@/config";
import {
  Blog,
  CaseStudiesType,
  OurProcess,
  ServiceHero,
  ServiceTab,
  Testimonial,
} from "@/types";

export async function getSingleCaseStudy(
  slug: string
): Promise<CaseStudiesType | null> {
  try {
    const res = await fetch(
      CMS_URL + "/case_studies" + "/" + slug + "?filter[status][_eq]=published",
      {
        cache: "no-store",
      }
    );

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: CaseStudiesType } = await res.json();

    return data.data;
  } catch (error) {
    console.log(`error fetching single case study -> ${slug}`, error);
    return null;
  }
}

export async function getRecentBlogs(
  slug: string,
  limit = 3
): Promise<Blog[] | null> {
  let url = `${CMS_URL}/blogs/?filter[slug][_neq]=${slug}&limit=${limit}&sort[date_created]=desc&filter[status][_eq]=published`;

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: Blog[] } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching recent blogs data", error);
    return null;
  }
}

export async function getSingleBlog(slug: string): Promise<Blog | null> {
  try {
    const res = await fetch(
      CMS_URL + "/blogs" + "/" + slug + "?filter[status][_eq]=published",
      {
        cache: "no-store",
      }
    );

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: Blog } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching services hero data", error);
    return null;
  }
}

export async function getTestimonials(): Promise<Testimonial[] | null> {
  try {
    const res = await fetch(
      CMS_URL + "/testimonials?filter[status][_eq]=published",
      { cache: "no-store" }
    );

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: Testimonial[] } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching services hero data", error);
    return null;
  }
}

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
  let url = `${CMS_URL}/case_studies?filter[status][_eq]=published&sort[date_created]=desc`;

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

export async function getBlogs(): Promise<Blog[] | null> {
  let url = `${CMS_URL}/blogs?sort[date_created]=desc&filter[status][_eq]=published`;

  try {
    console.log(url);

    const res = await fetch(url, {
      cache: "no-cache",
    });

    if (!res.ok) {
      throw new Error("Error fetching data");
    }

    const data: { data: Blog[] } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching blogs data", error);
    return null;
  }
}

export async function getProcessData(): Promise<OurProcess[] | null> {
  const url = `${CMS_URL}/our_process`;
  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: OurProcess[] } = await res.json();

    return data.data;
  } catch (error) {
    console.log("error fetching blogs data", error);
    return null;
  }
}
