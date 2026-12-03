import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import "./globals.css";

/**
 * TODO: replace the placeholder domain with the real deployed domain.
 * metadataBase must be absolute for Open Graph images to resolve.
 */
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
        url: "/avatar.png",
        width: 512,
        height: 512,
        alt: profile.avatarAlt,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${profile.displayName} · Trang cá nhân`,
    description:
      "Trang cá nhân của Thazh — tổng hợp mạng xã hội, liên kết và thông tin liên hệ.",
    images: ["/avatar.png"],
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
