import CityPage from "@/components/site/city-page";
import { getCity } from "@/lib/cities";
import content from "@/content/cities/tarpon-springs-fl";

export default function DumpsterRentalTarponSprings() {
  return <CityPage city={getCity("tarpon-springs-fl")} content={content} />;
}
