import { CategoryPageView } from "@/components/CategoryPageView";

export const metadata = {
  title: "پی ایس ایل 11",
  description: "پی ایس ایل — کیپیٹل نیوز۔",
  openGraph: {
    title: "پی ایس ایل 11 | Capital News",
  },
};

export default function PslPage() {
  return (
    <CategoryPageView
      category="psl"
      titleUr="پی ایس ایل 11"
      titleEn="PSL 11"
    />
  );
}
