import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "لائف اسٹائل",
  description: "لائف اسٹائل — کیپیٹل نیوز۔",
  openGraph: {
    title: "لائف اسٹائل | Capital News",
  },
};

export default function LifestylePage() {
  return (
    <CategoryPageView
      category="lifestyle"
      titleUr="لائف اسٹائل"
      titleEn="Lifestyle"
    />
  );
}
