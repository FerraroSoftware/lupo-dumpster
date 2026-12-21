import CityPage from "@/components/site/city-page";
import { getCity } from "@/lib/cities";
import content from "@/content/cities/east-lake-fl";

export default function DumpsterRentalEastLake() {
  return <CityPage city={getCity("east-lake-fl")} content={content} />;
}
