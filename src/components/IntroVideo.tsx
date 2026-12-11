import { Locale } from "@/lib/data";
import media from "../../content/media.json";

const v = media.introVideo;

export function IntroVideo({ locale }: { locale: Locale }) {
  const frame: React.CSSProperties = {
    position: "relative",
    width: "100%",
    aspectRatio: "16 / 9",
    borderRadius: 14,
    overflow: "hidden",
    background: "#2b2118",
  };

  // 1. Self-hosted video file in public/video/
  if (v.file) {
    return (
      <div style={frame}>
        <video
          src={v.file}
          poster={v.poster}
          controls
          playsInline
          preload="none"
          aria-label={v.alt[locale]}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    );
  }

  // 2. YouTube (unlisted) – loads only when the page is opened
  if (v.youtubeId) {
    return (
      <div style={frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
          title={v.alt[locale]}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      </div>
    );
  }

  // 3. Placeholder until the video is ready
  return (
    <div style={frame} role="img" aria-label={v.alt[locale]}>
      <img src={v.poster} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, color: "#faf6ee", textAlign: "center", padding: 16 }}>
        <span style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(250,246,238,.92)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#8b3a1f" /></svg>
        </span>
        <span style={{ fontSize: ".95rem", textShadow: "0 1px 4px rgba(0,0,0,.5)" }}>{v.label[locale]}</span>
      </div>
    </div>
  );
}
