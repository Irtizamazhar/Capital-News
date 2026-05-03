import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "صحت",
  description: "صحت، ادویات اور ہسپتالوں کی خبریں۔",
  openGraph: {
    title: "صحت | Capital News",
  },
};

export default function HealthPage() {
  return (
    <CategoryPageView category="health" titleUr="صحت" titleEn="Health" />
  );
}
