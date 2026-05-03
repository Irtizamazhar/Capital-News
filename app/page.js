import { PageShell } from "@/components/PageShell";
import { HeroSection } from "@/components/HeroSection";
import { NewsCard } from "@/components/NewsCard";
import { CategorySection } from "@/components/CategorySection";
import { Sidebar } from "@/components/Sidebar";
import { HomeTrendingHeading } from "@/components/HomeTrendingHeading";
import { HomeLatestSrOnly } from "@/components/HomeLatestSrOnly";
import {
  getAllNews,
  getNewsByCategory,
} from "@/lib/news-helpers";
import { getAllVideos } from "@/lib/video-helpers";
import { VideoSection } from "@/components/VideoSection";

export const metadata = {
  title: "صفحۂ اول",
  description:
    "کیپیٹل نیوز — تازہ ترین پاکستان اور دنیا کی خبریں۔ سچ کی آواز۔",
  openGraph: {
    title: "Capital News | صفحۂ اول",
    description: "تازہ ترین خبریں — پاکستان، کھیل، بزنس اور مزید۔",
  },
};

export default function HomePage() {
  const all = getAllNews();
  const hero = all[0];
  const mainGrid = all.slice(1, 7);
  const popular = all.slice(0, 8);
  const pakistan = getNewsByCategory("pakistan").slice(0, 3);
  const sports = getNewsByCategory("sports").slice(0, 3);
  const entertainment = getNewsByCategory("entertainment").slice(0, 3);
  const business = getNewsByCategory("business").slice(0, 3);
  const trending = all.slice(2, 10);
  const featuredVideos = getAllVideos().slice(0, 3);

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <HeroSection article={hero} />

        <VideoSection items={featuredVideos} />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <section aria-labelledby="latest-grid-heading">
              <HomeLatestSrOnly />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {mainGrid.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            <CategorySection
              titleUr="پاکستان"
              titleEn="Pakistan"
              articles={pakistan}
              categoryHref="/pakistan"
            />
            <CategorySection
              titleUr="کھیل"
              titleEn="Sports"
              articles={sports}
              categoryHref="/sports"
            />
            <CategorySection
              titleUr="انٹرٹینمنٹ"
              titleEn="Entertainment"
              articles={entertainment}
              categoryHref="/entertainment"
            />
            <CategorySection
              titleUr="بزنس"
              titleEn="Business"
              articles={business}
              categoryHref="/business"
            />

            <section className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800">
              <HomeTrendingHeading />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {trending.map((a) => (
                  <NewsCard key={a.id} article={a} compact />
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <Sidebar popularArticles={popular} />
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
