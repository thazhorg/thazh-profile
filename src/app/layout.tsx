import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import "./globals.css";

/** Deployed domain — metadataBase must be absolute for Open Graph images to resolve. */
const SITE_URL = "https://thazh.site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.displayName} · Trang cá nhân`,
  description:
    "Trang cá nhân của Thazh — tổng hợp mạng xã hội, liên kết và thông tin liên hệ.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${profile.displayName} · Trang cá nhân`,
    description:
      "Trang cá nhân của Thazh — tổng hợp mạng xã hội, liên kết và thông tin liên hệ.",
    images: [
      {
        url: profile.avatarSrc,
        width: 474,
        height: 474,
        alt: profile.avatarAlt,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${profile.displayName} · Trang cá nhân`,
    description:
      "Trang cá nhân của Thazh — tổng hợp mạng xã hội, liên kết và thông tin liên hệ.",
    images: [profile.avatarSrc],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
