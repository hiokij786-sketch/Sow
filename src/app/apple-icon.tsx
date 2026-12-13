import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
        <rect width="64" height="64" rx="18" fill="#f26a21" />
        <path
          d="M41.9 20.8c-2.2-2.1-5.2-3.2-9.1-3.2-6.9 0-11.6 3.8-11.6 9.4 0 4.9 3.4 7.3 10.2 8.7 4.1.8 5.4 1.6 5.4 3.3 0 1.9-1.8 3-4.9 3-3.2 0-6.1-1.3-8.9-3.9l-4.8 5.7c3.6 3.4 8.3 5.2 13.5 5.2 7.5 0 12.3-3.7 12.3-9.7 0-5.2-3.5-7.5-10.4-8.9-4-.8-5.2-1.5-5.2-3.1 0-1.7 1.5-2.7 4.1-2.7 2.7 0 5.2 1 7.7 3.1z"
          fill="#fff"
        />
      </svg>
    ),
    { ...size },
  );
}
