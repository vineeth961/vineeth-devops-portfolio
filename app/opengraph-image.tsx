import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

// Link preview image (LinkedIn, WhatsApp, etc). Generated automatically, 1200x630.
export const alt = `${profile.name}: ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["AWS & Azure", "Terraform", "Jenkins + Ansible", "Kubernetes & Docker", "Linux & PostgreSQL"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 90px",
          background: "#0b1020",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#34d399", letterSpacing: 2 }}>
          $ devops-portfolio
        </div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 800, marginTop: 24 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 40, color: "#94a3b8", marginTop: 10 }}>
          {profile.title}
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#e2e8f0", marginTop: 36, maxWidth: 980 }}>
          {profile.statement}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 44 }}>
          {chips.map((c) => (
            <div
              key={c}
              style={{
                display: "flex",
                fontSize: 26,
                color: "#6ee7b7",
                border: "2px solid rgba(52,211,153,0.5)",
                background: "rgba(16,185,129,0.12)",
                borderRadius: 10,
                padding: "8px 18px",
                marginRight: 14,
                marginBottom: 12,
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
