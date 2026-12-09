// ===== [SECTION: APP / apple_icon] =====
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #070B19 0%, #0F172A 100%)",
          borderRadius: 36,
        }}
      >
        <svg width="132" height="132" viewBox="0 0 64 64" fill="none">
          <polygon
            points="32,4 58,24 32,60 6,24"
            fill="#0E1530"
            stroke="#38BDF8"
            strokeWidth="3"
          />
          <polygon points="35,14 22,34 31,34 27,50 42,29 33,29" fill="#E0F2FE" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
// ===== [END SECTION] =====