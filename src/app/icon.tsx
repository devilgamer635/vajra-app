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
          background: "linear-gradient(135deg, #070C18 0%, #0F172A 100%)",
          borderRadius: 112,
        }}
      >
        <svg width="360" height="360" viewBox="0 0 40 40" fill="none">
          <path d="M20 5L34 20L20 35L6 20L20 5Z" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M11 11.5H16.2L20 21.2L23.8 11.5H29L21.8 29.5H18.2L11 11.5Z" fill="#38BDF8" />
          <path d="M20 7.5L22.3 11L20 14.5L17.7 11L20 7.5Z" fill="#F8FAFC" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
// ===== [END SECTION] =====
