import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "جرائم",
  description: "پولیس، عدالتیں اور جرائم کی خبریں۔",
  openGraph: {
    title: "جرائم | Capital News",
  },
};

export default function CrimePage() {
  return (
    <CategoryPageView category="crime" titleUr="جرائم" titleEn="Crime" />
  );
}
