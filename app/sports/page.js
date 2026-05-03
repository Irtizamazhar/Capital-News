import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "کھیل",
  description: "کھیلوں کی تازہ ترین خبریں — کرکٹ، فٹبال، ہاکی اور مزید۔",
  openGraph: {
    title: "کھیل | Capital News",
  },
};

export default function SportsPage() {
  return (
    <CategoryPageView category="sports" titleUr="کھیل" titleEn="Sports" />
  );
}
