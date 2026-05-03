import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "ٹاپ ٹرینڈز",
  description: "ٹاپ ٹرینڈز — کیپیٹل نیوز۔",
  openGraph: {
    title: "ٹاپ ٹرینڈز | Capital News",
  },
};

export default function TrendsPage() {
  return (
    <CategoryPageView
      category="trends"
      titleUr="ٹاپ ٹرینڈز"
      titleEn="Top Trends"
    />
  );
}
