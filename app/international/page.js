import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "انٹرنیشنل",
  description: "بیرون ملک خبریں اور عالمی واقعات۔",
  openGraph: {
    title: "انٹرنیشنل | Capital News",
  },
};

export default function InternationalPage() {
  return (
    <CategoryPageView
      category="international"
      titleUr="انٹرنیشنل"
      titleEn="International"
    />
  );
}
