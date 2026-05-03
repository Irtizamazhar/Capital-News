import { PageShell } from "@/components/PageShell";
import { VideoCard } from "@/components/VideoCard";
import { VideosPageHeading } from "@/components/VideosPageHeading";
import { getAllVideos } from "@/lib/video-helpers";

export const metadata = {
  title: "ویڈیوز",
  description: "کیپیٹل نیوز — خصوصی ویڈیوز، تقریریں اور پروگرام۔",
  openGraph: {
    title: "ویڈیوز | Capital News",
    description: "Watch Capital News video reports and programmes.",
  },
};

export default function VideosPage() {
  const all = getAllVideos();

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-10">
        <VideosPageHeading />
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {all.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </main>
    </PageShell>
  );
}
