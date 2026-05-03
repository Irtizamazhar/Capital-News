import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "سائنس و ٹیکنالوجی",
  description: "سائنس و ٹیکنالوجی — کیپیٹل نیوز۔",
  openGraph: {
    title: "سائنس و ٹیکنالوجی | Capital News",
  },
};

export default function ScienceTechnologyPage() {
  return (
    <CategoryPageView
      category="science_technology"
      titleUr="سائنس و ٹیکنالوجی"
      titleEn="Science & Technology"
    />
  );
}
