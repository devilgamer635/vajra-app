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
          background: "#090D16",
          borderRadius: 38,
        }}
      >
        <svg width="128" height="128" viewBox="0 0 32 32" fill="none">
          <path d="M4.5 6H10.8L15.5 16.8L12.3 23.2L4.5 6Z" fill="#F8FAFC" />
          <path d="M21.2 6H27.5L16.8 27.4L14.5 22.8L21.2 6Z" fill="#38BDF8" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
// ===== [END SECTION] =====