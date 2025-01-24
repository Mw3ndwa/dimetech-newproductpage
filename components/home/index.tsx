import dynamic from "next/dynamic";
import { PageLoading } from "../common";

export { default as OurServices } from "./services";
export { default as OurStats } from "./stats";
export { default as Clients } from "./clients";
export { default as LatestNews } from "./latest-news";

export const Hero = dynamic(() => import("./hero2"), {
  ssr: false,
  loading: () => <PageLoading />,
});
