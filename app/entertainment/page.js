import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "انٹرٹینمنٹ",
  description: "فلم، ڈرامہ، موسیقی اور شوبز کی خبریں۔",
  openGraph: {
    title: "انٹرٹینمنٹ | Capital News",
  },
};

export default function EntertainmentPage() {
  return (
    <CategoryPageView
      category="entertainment"
      titleUr="انٹرٹینمنٹ"
      titleEn="Entertainment"
    />
  );
}
