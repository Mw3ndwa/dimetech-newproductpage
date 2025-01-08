import { CMS_ASSETS_URL } from "@/config";

export function getAssetUrl(asset: string) {
  return CMS_ASSETS_URL + "/" + asset;
}
