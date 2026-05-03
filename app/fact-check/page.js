import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "فیکٹ چیک",
  description: "فیکٹ چیک — کیپیٹل نیوز۔",
  openGraph: {
    title: "فیکٹ چیک | Capital News",
  },
};

export default function FactCheckPage() {
  return (
    <CategoryPageView
      category="fact_check"
      titleUr="فیکٹ چیک"
      titleEn="Fact Check"
    />
  );
}
