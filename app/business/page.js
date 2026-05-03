import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "بزنس",
  description: "کاروبار، اسٹاک مارکیٹ اور معیشت کی خبریں۔",
  openGraph: {
    title: "بزنس | Capital News",
  },
};

export default function BusinessPage() {
  return (
    <CategoryPageView category="business" titleUr="بزنس" titleEn="Business" />
  );
}
