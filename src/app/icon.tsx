// ===== [SECTION: APP / icon] =====
import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #050811 0%, #0D162C 100%)",
          borderRadius: 116,
          border: "8px solid rgba(56, 189, 248, 0.28)",
        }}
      >
        <svg width="360" height="360" viewBox="0 0 40 40" fill="none">
          <path d="M20 4L35 20L20 36L5 20L20 4Z" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M10.5 11.5H16L20 22L24 11.5H29.5L21.8 30H18.2L10.5 11.5Z" fill="#F8FAFC" />
          <path d="M20 6.8L22.6 10.6L20 14.4L17.4 10.6L20 6.8Z" fill="#F59E0B" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
// ===== [END SECTION] =====