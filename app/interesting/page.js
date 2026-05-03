import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "دلچسپ و عجیب",
  description: "دلچسپ و عجیب — کیپیٹل نیوز۔",
  openGraph: {
    title: "دلچسپ و عجیب | Capital News",
  },
};

export default function InterestingPage() {
  return (
    <CategoryPageView
      category="interesting"
      titleUr="دلچسپ و عجیب"
      titleEn="Interesting & Weird"
    />
  );
}
