import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "رائے",
  description: "کالم، تجزیے اور آراء — کیپیٹل نیوز۔",
  openGraph: {
    title: "رائے | Capital News",
  },
};

export default function OpinionPage() {
  return (
    <CategoryPageView category="opinion" titleUr="رائے" titleEn="Opinion" />
  );
}
