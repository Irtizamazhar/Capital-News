import { PageShell } from "./PageShell";
import { CategoryFeed } from "./CategoryFeed";
import { CategoryPageHeading } from "./CategoryPageHeading";
import { CategoryPageKicker } from "./CategoryPageKicker";
import { getNewsByCategory } from "@/lib/news-helpers";

export function CategoryPageView({ category, titleUr, titleEn }) {
  const articles = getNewsByCategory(category);

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-10">
        <header className="mb-10 border-b-2 border-primary pb-6">
          <CategoryPageKicker />
          <CategoryPageHeading titleUr={titleUr} titleEn={titleEn} />
        </header>
        <CategoryFeed articles={articles} />
      </main>
    </PageShell>
  );
}
