/**
 * Central profile data — the single source of truth for the whole site.
 *
 * Edit THIS file to update the profile. No component hardcodes personal
 * data; every section reads from here.
 *
 * TODO (before publishing): replace every placeholder marked TODO below
 * with real values — display name, username, bio, avatar, social URLs,
 * QR images (public/qr/*) and email addresses. Placeholders use the
 * reserved `example.com` domain and `your-username` handles on purpose,
 * so they are never mistaken for real accounts.
 */

export const BIO_MAX_LENGTH = 200;

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export interface Profile {
  /** Display name shown as the main heading. */
  displayName: string;
  /** Username shown under the display name. TODO: replace with the real handle. */
  username: string;
  /**
   * Site-configured verification. The blue badge ONLY means this profile
   * was verified on this website — it does NOT imply verification by any
   * social platform. The UI states this explicitly next to the badge.
   */
  verified: boolean;
  /** Short introduction, max 200 characters (enforced by getDisplayBio). */
  bio: string;
  /** Square (1:1) avatar image in `public/`. Shown circular. */
  avatarSrc: string;
  avatarAlt: string;
}

export const profile: Profile = {
  displayName: "Hoang Thanh",
  username: "@thazh", // TODO: replace with the real username
  verified: true,
  bio: "Xin chào, mình là Thazh. Đây là trang tổng hợp các liên kết, mạng xã hội và cách liên hệ với mình.",
  avatarSrc: "/avatar.png", // TODO: replace public/avatar.png with a real 1:1 photo
  avatarAlt: "Avatar của Thazh Đẹp Trai 🤡",
};

/** Bio clamped to BIO_MAX_LENGTH, plus the character count for the UI. */
export function getDisplayBio(): { text: string; length: number; max: number } {
  const text = profile.bio.slice(0, BIO_MAX_LENGTH);
  return { text, length: text.length, max: BIO_MAX_LENGTH };
}

/* ------------------------------------------------------------------ */
/* Social links — 13 platforms                                         */
/* ------------------------------------------------------------------ */

export type SocialLinkType = "url" | "qr";

export interface SocialLink {
  /** Platform name shown in the UI. */
  platform: string;
  /** "url" opens the link in a new tab; "qr" opens a QR dialog. */
  type: SocialLinkType;
  /** Destination URL for type "url". Use a real URL; placeholders below are TODO. */
  url?: string;
  /**
   * Path to an uploaded QR image in `public/qr/` for type "qr".
   * `null` = no QR image configured yet — the UI shows an
   * "add your QR image" placeholder and NEVER fabricates a QR code
   * from a URL. To add one: drop the image into `public/qr/`
   * (e.g. `public/qr/wechat.png`) and set this field to that path.
   */
  qrImage?: string | null;
  /** Account handle / ID shown under the platform name (and under the QR). */
  accountName: string;
  /** Hide the platform from the site without deleting it. */
  visible: boolean;
}

export const socialLinks: SocialLink[] = [
  // --- URL platforms (9) -------------------------------------------
  { platform: "Facebook", type: "url", url: "https://facebook.com/imthazh", accountName: "imthazh", visible: true }, // TODO: real URL
  { platform: "Messenger", type: "url", url: "https://m.me/imthazh", accountName: "imthazh", visible: true }, // TODO: real URL
  { platform: "Instagram", type: "url", url: "https://instagram.com/imthazh", accountName: "@imthazh", visible: true }, // TODO: real URL
  { platform: "Threads", type: "url", url: "https://threads.net/@imthazh", accountName: "@imthazh", visible: true }, // TODO: real URL
  { platform: "TikTok", type: "url", url: "https://tiktok.com/@tha.zh", accountName: "@tha.zh", visible: true }, // TODO: real URL
  { platform: "Telegram", type: "url", url: "https://t.me/h0angth4nh", accountName: "@h0angth4nh", visible: true }, // TODO: real URL
  { platform: "Locket Widget", type: "url", url: "https://locket.cam/t4hh.2", accountName: "t4hh.2", visible: true }, // TODO: real URL
  { platform: "VK", type: "url", url: "https://vk.com/thazh", accountName: "thazh", visible: true }, // TODO: real URL
  { platform: "X (Twitter)", type: "url", url: "https://x.com/hgthazh", accountName: "@hgthazh", visible: true }, // TODO: real URL
  // --- QR-code platforms (4) ---------------------------------------
  // No QR image is generated from a URL. Upload your own account QR
  // image to public/qr/<platform>.png and set qrImage to that path.
  { platform: "WeChat", type: "qr", qrImage: null, accountName: "hoangthazh", visible: true }, // TODO: add public/qr/wechat.png
  { platform: "Douyin", type: "qr", qrImage: null, accountName: "thazh", visible: true }, // TODO: add public/qr/douyin.png
  { platform: "Xiaohongshu (RED)", type: "qr", qrImage: null, accountName: "thazh", visible: true }, // TODO: add public/qr/xiaohongshu.png
  { platform: "Weibo", type: "qr", qrImage: null, accountName: "hgthazh", visible: true }, // TODO: add public/qr/weibo.png
];

/* ------------------------------------------------------------------ */
/* Other links                                                         */
/* ------------------------------------------------------------------ */

export interface OtherLink {
  title: string;
  url: string;
  description?: string;
  /** Short label used for the link's icon tile (e.g. an emoji-free initial). */
  iconLabel: string;
  visible: boolean;
}

export const otherLinks: OtherLink[] = [
//  { title: "Portfolio cá nhân", url: "https://example.com", description: "Trang portfolio chính thức của mình.", iconLabel: "P", visible: true }, // TODO: real URL
  { title: "Blog cá nhân", url: "https://thazh.site/blog", description: "Bài viết và ghi chú cá nhân.", iconLabel: "B", visible: true }, // TODO: real URL
//  { title: "Dự án của mình", url: "https://thazh.site/projects", description: "Các dự án mình đang phát triển.", iconLabel: "Pj", visible: true }, // TODO: real URL
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export interface ContactEmail {
  label: string;
  email: string;
}

export const contactEmails: ContactEmail[] = [
  { label: "Email cá nhân", email: "hgtienthanh@gmail.com" }, // TODO: real address
  { label: "Email công việc", email: "me@thazh.site" }, // TODO: real address
  { label: "Email khác", email: "hoangthanh@thazh.site" }, // TODO: real address
];

/* ------------------------------------------------------------------ */
/* Products & Services                                                 */
/* ------------------------------------------------------------------ */

export type ProductStatus = "coming_soon" | "available" | "in_development";

export interface Product {
  name: string;
  description: string;
  imageSrc?: string;
  url?: string;
  status: ProductStatus;
}

/**
 * The catalogue is intentionally EMPTY: products/services are still being
 * developed, so the section shows "Đang cập nhật" (Coming Soon) with
 * neutral placeholder cards and NO fake products or unconfirmed info.
 * To launch a product later, add an entry here — the UI renders it
 * automatically.
 */
export const products: Product[] = [];
export const productsStatus: ProductStatus = "coming_soon";

/** Number of neutral placeholder cards shown while products are coming soon. */
export const comingSoonPlaceholderCount = 3;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** True only for http(s) URLs — guards against invalid or unsafe links. */
export function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
