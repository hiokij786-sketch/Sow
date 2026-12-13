import { ImageResponse } from "next/og";

export const alt = "SowTools business management software — your business, in sync";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "70px 86px",
          background: "#faf9f7",
          color: "#171717",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 690 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 62 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                background: "#f26a21",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 43,
                fontWeight: 700,
              }}
            >
              S
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: -2 }}>SowTools</div>
              <div style={{ fontSize: 13, letterSpacing: 2, color: "#77716c" }}>BUSINESS MANAGER</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 59, lineHeight: 1.08, fontWeight: 700, letterSpacing: -2.5 }}>
            <span>Your business,</span>
            <span>in sync.</span>
          </div>
          <div style={{ fontSize: 22, color: "#68615b", marginTop: 26 }}>
            Sales, customers, inventory, and cash flow — together.
          </div>
        </div>
        <div
          style={{
            width: 285,
            height: 285,
            borderRadius: 56,
            background: "#fff0e5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(8deg)",
          }}
        >
          <div
            style={{
              width: 166,
              height: 166,
              borderRadius: 38,
              background: "#f26a21",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 118,
              fontWeight: 700,
              fontFamily: "Georgia, serif",
            }}
          >
            S
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
