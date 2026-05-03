import { PageShell } from "@/components/PageShell";
import { SearchView } from "@/components/SearchView";
import { searchNews } from "@/lib/news-helpers";

export async function generateMetadata({ searchParams }) {
  const q =
    typeof searchParams?.q === "string"
      ? searchParams.q
      : Array.isArray(searchParams?.q)
        ? searchParams.q[0]
        : "";
  const title = q.trim()
    ? `تلاش: ${q.trim()} | Capital News`
    : "تلاش | Capital News";
  return {
    title,
    description: "کیپیٹل نیوز — خبروں میں تلاش۔",
    openGraph: { title },
  };
}

export default function SearchPage({ searchParams }) {
  const q =
    typeof searchParams?.q === "string"
      ? searchParams.q
      : Array.isArray(searchParams?.q)
        ? searchParams.q[0]
        : "";
  const articles = searchNews(q);

  return (
    <PageShell>
      <SearchView query={q} articles={articles} />
    </PageShell>
  );
}
