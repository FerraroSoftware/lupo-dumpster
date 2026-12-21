import CityPage from "@/components/site/city-page";
import { getCity } from "@/lib/cities";
import content from "@/content/cities/port-richey-fl";

export default function DumpsterRentalPortRichey() {
  return <CityPage city={getCity("port-richey-fl")} content={content} />;
}
