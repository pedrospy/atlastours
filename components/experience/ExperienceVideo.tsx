import { parseSiteVideo } from "@/lib/media/video";

type Props = {
  src: string;
  title: string;
  label: string;
  poster?: string;
};

export function ExperienceVideo({ src, title, label, poster }: Props) {
  const video = parseSiteVideo(src);
  if (!video) return null;

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-midnight sm:text-3xl">{label}</h2>
      <div className="ornament-divider !mx-0 !max-w-[120px]" />
      <div className="mt-6 overflow-hidden border border-sand-200 bg-midnight">
        {video.kind === "file" ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={poster}
            className="aspect-video w-full bg-black"
            aria-label={title}
          >
            <source src={video.src} type={video.src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
          </video>
        ) : (
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
