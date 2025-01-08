import { CMS_URL } from "@/config";
import { ServiceHero } from "@/types";

export async function getServicesHeroData(): Promise<ServiceHero | null> {
  try {
    const res = await fetch(CMS_URL + "/services_hero");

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
