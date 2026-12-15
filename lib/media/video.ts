export type SiteVideo =
  | { kind: "file"; src: string }
  | { kind: "youtube"; id: string };

const LOCAL_FILE = /^\/videos\/(?!.*\.\.)[a-zA-Z0-9._-]+\.(mp4|webm)$/;
const YOUTUBE_ID = /^[a-zA-Z0-9_-]{11}$/;

export function parseSiteVideo(value: string): SiteVideo | null {
  const trimmed = value.trim();
  if (LOCAL_FILE.test(trimmed)) return { kind: "file", src: trimmed };

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const host = url.hostname.replace(/^www\./, "");
  let id: string | null = null;

  if (host === "youtu.be") {
    id = url.pathname.split("/").filter(Boolean)[0] ?? null;
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    if (url.pathname === "/watch") {
      id = url.searchParams.get("v");
    } else {
      const [, kind, videoId] = url.pathname.split("/");
      if (kind === "embed" || kind === "shorts" || kind === "live") id = videoId ?? null;
    }
  }

  if (!id || !YOUTUBE_ID.test(id)) return null;
  return { kind: "youtube", id };
}
