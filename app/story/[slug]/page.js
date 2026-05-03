import { notFound } from "next/navigation";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { SocialShare } from "@/components/SocialShare";
import { NewsCard } from "@/components/NewsCard";
import { ArticleMeta } from "@/components/ArticleMeta";
import {
  getNewsBySlug,
  getRelatedArticles,
} from "@/lib/news-helpers";
import { newsArticles } from "@/data/news";
import { StoryTitle } from "@/components/StoryTitle";
import { StoryRelatedHeading } from "@/components/StoryRelated";
import { StoryBackLink } from "@/components/StoryBackLink";
import { StoryArticleBody } from "@/components/StoryArticleBody";

export async function generateStaticParams() {
  return newsArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const article = getNewsBySlug(params.slug);
  if (!article) {
    return { title: "Not found" };
  }
  const url = `https://capitalnews.example/story/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, width: 1200, height: 675, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default function StoryPage({ params }) {
  const article = getNewsBySlug(params.slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.category, article.id, 4);

  return (
    <PageShell>
      <article className="mx-auto max-w-4xl px-4 py-10">
        <StoryTitle article={article} />
        <div className="mt-4">
          <ArticleMeta article={article} />
        </div>

        <figure className="relative mt-8 aspect-video w-full overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800">
          <Image
            src={article.image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="(max-width:896px) 100vw, 896px"
          />
        </figure>

        <StoryArticleBody article={article} />

        <div className="mt-10">
          <SocialShare article={article} />
        </div>

        {related.length ? (
          <section className="mt-14 border-t border-zinc-200 pt-10 dark:border-zinc-800">
            <StoryRelatedHeading />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((a) => (
                <NewsCard key={a.id} article={a} compact />
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-10 text-center">
          <StoryBackLink />
        </div>
      </article>
    </PageShell>
  );
}
