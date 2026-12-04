/**
 * Central profile data — the single source of truth for the whole site.
 *
 * Edit THIS file to update the profile. No component hardcodes personal
 * data; every section reads from here.
 *
 * Real data taken from the GitHub repo thazhorg/thazh-profile (branch
 * main, head 373fba88e0663cc9f7143a80ac5a6d27667be8be, "first commit"),
 * merged 2026-12-04 into the polished local UI. Avatar and QR images are
 * the newer remote URLs supplied by the user on 2026-12-04 (see
 * `profile.avatarSrc` and the QR entries); only the WeChat QR URL failed
 * verification (see its comment).
 */

export const BIO_MAX_LENGTH = 200;

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export interface Profile {
  /** Display name shown as the main heading. */
  displayName: string;
  /** Username shown under the display name. */
  username: string;
  /**
   * Site-configured verification. The blue badge ONLY means this profile
   * was verified on this website — it does NOT imply verification by any
   * social platform. The UI states this explicitly next to the badge.
   */
  verified: boolean;
  /** Short introduction, max 200 characters (enforced by getDisplayBio). */
  bio: string;
  /**
   * Square (1:1) avatar image, shown circular. Remote URL supplied
   * by the user (474×474, verified HTTP 200 on 2026-12-04). The local
   * `public/avatar.png` remains as the Avatar `fallbackSrc` if it fails.
   */
  avatarSrc: string;
  avatarAlt: string;
}

export const profile: Profile = {
  displayName: "Hoang Thanh",
  username: "@thazh",
  verified: true,
  bio: "Xin chào, mình là Thazh. Đây là trang tổng hợp các liên kết, mạng xã hội và cách liên hệ với mình.",
  avatarSrc: "http://cdn.thazh.site/pr5/avatar-public/avatar.png", // real avatar supplied by the user (remote, 1:1)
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
  /** Destination URL for type "url". */
  url?: string;
  /**
   * QR image for type "qr": a remote URL supplied by the user, or a path
   * to an uploaded image in `public/qr/` (e.g. `/qr/wechat.png`).
   * `null` = no QR image configured yet — the UI shows an
   * "add your QR image" placeholder and NEVER fabricates a QR code
   * from a URL. The UI also handles a configured image that fails to
   * load (e.g. the WeChat URL below) with a clear error state.
   */
  qrImage?: string | null;
  /** Account handle / ID shown under the platform name (and under the QR). */
  accountName: string;
  /** Hide the platform from the site without deleting it. */
  visible: boolean;
}

export const socialLinks: SocialLink[] = [
  // --- URL platforms (9) — real data from thazhorg/thazh-profile ---
  { platform: "Facebook", type: "url", url: "https://facebook.com/imthazh", accountName: "imthazh", visible: true },
  { platform: "Messenger", type: "url", url: "https://m.me/imthazh", accountName: "imthazh", visible: true },
  { platform: "Instagram", type: "url", url: "https://instagram.com/imthazh", accountName: "@imthazh", visible: true },
  { platform: "Threads", type: "url", url: "https://threads.net/@imthazh", accountName: "@imthazh", visible: true },
  { platform: "TikTok", type: "url", url: "https://tiktok.com/@tha.zh", accountName: "@tha.zh", visible: true },
  { platform: "Telegram", type: "url", url: "https://t.me/h0angth4nh", accountName: "@h0angth4nh", visible: true },
  { platform: "Locket Widget", type: "url", url: "https://locket.cam/t4hh.2", accountName: "t4hh.2", visible: true },
  { platform: "VK", type: "url", url: "https://vk.com/thazh", accountName: "thazh", visible: true },
  { platform: "X (Twitter)", type: "url", url: "https://x.com/hgthazh", accountName: "@hgthazh", visible: true },
  // --- QR-code platforms (4) ---------------------------------------
  // Real QR poster images supplied by the user (remote URLs). They are
  // portrait posters, not square QR codes alone — the UI displays them
  // with object-fit: contain on a white card so the whole image is
  // visible. Account names are the real ones from thazhorg/thazh-profile.
  // WeChat: this URL returned 403 (via a 302 to InfinityFree's error
  // page) when verified on 2026-12-04, so it is expected to fail in the
  // browser — the UI shows a graceful error state instead of breaking.
  { platform: "WeChat", type: "qr", qrImage: "http://cdn.thazh.site/pr5/qrcode/pub/wechat.png", accountName: "hoangthazh", visible: true },
  { platform: "Douyin", type: "qr", qrImage: "http://cdn.thazh.site/pr5/qrcode/douyin.png", accountName: "thazh", visible: true },
  { platform: "Xiaohongshu (RED)", type: "qr", qrImage: "http://cdn.thazh.site/pr5/qrcode/xiaohongshu.png", accountName: "thazh", visible: true },
  { platform: "Weibo", type: "qr", qrImage: "http://cdn.thazh.site/pr5/qrcode/weibo.png", accountName: "hgthazh", visible: true },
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
  // Only one active entry, per thazhorg/thazh-profile — Portfolio and
  // "Dự án của mình" are commented out in the repo; do not add them back.
  { title: "Blog cá nhân", url: "https://thazh.site/blog", description: "Bài viết và ghi chú cá nhân.", iconLabel: "B", visible: true },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export interface ContactEmail {
  label: string;
  email: string;
}

export const contactEmails: ContactEmail[] = [
  { label: "Email cá nhân", email: "hgtienthanh@gmail.com" },
  { label: "Email công việc", email: "me@thazh.site" },
  { label: "Email khác", email: "hoangthanh@thazh.site" },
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
