import { PageShell } from "@/components/PageShell";
import { LatestNewsList } from "@/components/LatestNewsList";
import { getAllNews } from "@/lib/news-helpers";

export const metadata = {
  title: "تازہ ترین",
  description: "تمام تازہ ترین خبریں وقت کے ساتھ — کیپیٹل نیوز۔",
  openGraph: {
    title: "تازہ ترین | Capital News",
    description: "Chronological Urdu news feed.",
  },
};

export default function LatestPage() {
  const articles = getAllNews();

  return (
    <PageShell>
      <LatestNewsList articles={articles} />
    </PageShell>
  );
}
