import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "پاکستان",
  description: "پاکستان کی تازہ ترین خبریں — کیپیٹل نیوز۔",
  openGraph: {
    title: "پاکستان | Capital News",
  },
};

export default function PakistanPage() {
  return (
    <CategoryPageView
      category="pakistan"
      titleUr="پاکستان"
      titleEn="Pakistan"
    />
  );
}
