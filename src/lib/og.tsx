import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Shared renderer for every Open Graph / Twitter card image (1200×630).
// Satori (next/og) only takes inline styles, so the brand colors from
// globals.css are repeated here as plain values.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const C = {
  bg: "#07070A",
  fg: "#F5F5F7",
  muted: "#9A9AA5",
  faint: "rgba(245,245,247,0.06)",
  brand: "#DC3326",
};

const loadAssets = async () => {
  const [medium, bold, lockup, mark] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/Assistant-500.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/Assistant-700.ttf")),
    readFile(join(process.cwd(), "public/brand/logo-lockup-white.png")),
    readFile(join(process.cwd(), "public/brand/logo-mark-white.png")),
  ]);
  const dataUrl = (b: Buffer) => `data:image/png;base64,${b.toString("base64")}`;
  return { medium, bold, lockup: dataUrl(lockup), mark: dataUrl(mark) };
};

type OgCard = {
  /** Small red label above the title, e.g. "Amazon services". */
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Up to 3 are shown as pills along the bottom. */
  tags?: readonly string[];
};

export async function renderOgImage({ eyebrow, title, subtitle, tags = [] }: OgCard) {
  const { medium, bold, lockup, mark } = await loadAssets();
  const titleSize = title.length > 30 ? 76 : title.length > 18 ? 88 : 104;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Assistant",
          color: C.fg,
          backgroundColor: C.bg,
        }}
      >
        {/* Background: faint grid, red glow bottom-right, oversized brand mark */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: `linear-gradient(${C.faint} 1px, transparent 1px), linear-gradient(90deg, ${C.faint} 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: `radial-gradient(circle at 100% 100%, rgba(220,51,38,0.55) 0%, rgba(220,51,38,0.22) 30%, rgba(220,51,38,0) 60%), linear-gradient(90deg, rgba(7,7,10,0.9) 0%, rgba(7,7,10,0.5) 55%, rgba(7,7,10,0) 100%)`,
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
        <img src={mark} width={460} height={467} alt="" style={{ position: "absolute", right: -70, top: 60, opacity: 0.1 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 6, display: "flex", backgroundColor: C.brand }} />

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "64px 80px 60px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
            <img src={lockup} width={235} height={36} alt="" />
            <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: C.muted }}>ecommercesteem.com</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 24, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: C.brand }}>
              <div style={{ width: 40, height: 3, marginRight: 16, display: "flex", backgroundColor: C.brand }} />
              {eyebrow}
            </div>
            <div style={{ display: "flex", maxWidth: 780, marginTop: 20, fontSize: titleSize, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 36, fontWeight: 500, lineHeight: 1.3, color: C.muted, maxWidth: 800 }}>{subtitle}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 48 }}>
            {tags.slice(0, 3).map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  padding: "10px 22px",
                  borderRadius: 999,
                  border: "1px solid rgba(245,245,247,0.18)",
                  backgroundColor: "rgba(245,245,247,0.04)",
                  fontSize: 22,
                  fontWeight: 500,
                  color: C.fg,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Assistant", data: medium, weight: 500, style: "normal" },
        { name: "Assistant", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
