import { CMS_URL } from "@/config";
import { ServiceHero, ServiceTab } from "@/types";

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
