import { CMS_URL } from "@/config";
import { cachedAbitAboutUs, cachedWhyUs } from "@/data/about";
import cachedHomepageData from "@/data/homepage";
import {
  AbitAboutUs,
  Blog,
  CaseStudiesType,
  Globals,
  HomePageType,
  OurProcess,
  PrivacyPolicy,
  ServiceHero,
  ServiceTab,
  Terms,
  Testimonial,
  WhyUs,
} from "@/types";

export async function getMetadata(): Promise<Globals> {
  let url = `${CMS_URL}/items/globals`;

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: Globals } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to Fetch Metadata", error);

    return {
      title: "Dimetech group | Digital solutions provider",
      description: `Dimetech Group is a full-service digital and
       media content service provider based in Kenya.
        We combine creativity, technological trends, and strategic planning to help businesses 
        flourish in this fast-paced digital era. With technological expertise and analytical 
        know-how, our team of curious, creative, and technical experts provide support 
        to help businesses in the digital transformation of their business models. 
        Providing Custom, Dynamic & Robust Web Application Development Services in Kenya. 
        We offer outstanding Web Design in Nairobi, Kenya.`,
      keywords:
        "Best web developers kenya, Web Experts in Nairobi, Digital marketing in Nairobi, Web Design Company in Kenya, Programatic ads in Nairobi",
    };
  }
}

export async function getWhyUs(): Promise<WhyUs> {
  let url = `${CMS_URL}/items/why_us`;

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: WhyUs } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to Fetch A Bit About Us Data", error);

    return cachedWhyUs;
  }
}

export async function getAbitAboutUs(): Promise<AbitAboutUs> {
  let url = `${CMS_URL}/items/abit_about_us`;

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: AbitAboutUs } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to Fetch Abit About Us Data", error);
    return cachedAbitAboutUs;
  }
}

export async function getHomepage(): Promise<HomePageType> {
  let url = `${CMS_URL}/items/homepage/?fields=*,services.*,case_studies.*,blogs.*,clients.*`;

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: HomePageType } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to Fetch Homepage Data");

    return cachedHomepageData;
  }
}

export async function getTerms(): Promise<Terms | null> {
  try {
    const res = await fetch(CMS_URL + "/items/terms_and_conditions", {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: Terms } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch Terms", error);
    return null;
  }
}

export async function getPrivacyPolicy(): Promise<PrivacyPolicy | null> {
  try {
    const res = await fetch(CMS_URL + "/items/privacy_policy", {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Error fetching data");

    const data: { data: PrivacyPolicy } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch Privacy policy", error);
    return null;
  }
}

export async function getSingleCaseStudy(
  slug: string,
): Promise<CaseStudiesType | null> {
  try {
    const res = await fetch(CMS_URL + "/items/case_studies" + "/" + slug, {
      cache: "no-store",
    });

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
  limit = 3,
): Promise<Blog[] | null> {
  let url = `${CMS_URL}/items/blogs/?filter[slug][_neq]=${slug}&limit=${limit}&sort[date_created]=desc&filter[status][_eq]=published`;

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
      CMS_URL + "/items/blogs" + "/" + slug + "?filter[status][_eq]=published",
      {
        cache: "no-store",
      },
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
      CMS_URL + "/items/testimonials?filter[status][_eq]=published",
      { cache: "no-store" },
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
    const res = await fetch(CMS_URL + "/items/services_hero", {
      cache: "no-store",
    });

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
    const res = await fetch(CMS_URL + "/items/" + "/service_tabs", {
      cache: "no-store",
    });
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
  let url = `${CMS_URL}/items/case_studies?sort[date_created]=desc`;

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
  let url = `${CMS_URL}/items/blogs?sort[]=-date_created&filter[status][_eq]=published`;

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
  const url = `${CMS_URL}/items/our_process`;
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
