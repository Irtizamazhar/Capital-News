import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "ٹیکنالوجی",
  description: "ٹیکنالوجی، اسٹارٹ اپ اور ڈیجیٹل پاکستان۔",
  openGraph: {
    title: "ٹیکنالوجی | Capital News",
  },
};

export default function TechnologyPage() {
  return (
    <CategoryPageView
      category="technology"
      titleUr="ٹیکنالوجی"
      titleEn="Technology"
    />
  );
}
