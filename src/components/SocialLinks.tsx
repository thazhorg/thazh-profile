"use client";

import { useState } from "react";
import { ArrowUpRight, QrCode } from "lucide-react";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import BrandMark from "./BrandMark";
import QrDialog from "./QrDialog";
import QrThumb from "./QrThumb";
import { isValidHttpUrl, socialLinks, type SocialLink } from "@/data/profile";

/**
 * Social links — all 13 platforms from the profile config.
 * URL platforms open in a new tab (AstryX Link with isExternalLink adds
 * the external indicator and safe rel tokens) and carry an arrow
 * affordance. QR platforms show a real thumbnail preview of the QR
 * poster and open the large-QR dialog; the right-side QR icon makes
 * the two row types instantly distinguishable.
 */
export default function SocialLinks() {
  const [selectedQr, setSelectedQr] = useState<SocialLink | null>(null);
  const visible = socialLinks.filter((link) => link.visible);

  return (
    <VStack gap={3}>
      <VStack gap={0}>
        <Text type="label" color="secondary" className="section-kicker">
          13 nền tảng
        </Text>
        <Heading level={2} className="section-head">
          Mạng xã hội
        </Heading>
        <Text color="secondary">
          Nhấn vào một nền tảng để mở liên kết, hoặc xem mã QR đối với các
          nền tảng dùng QR.
        </Text>
      </VStack>
      <VStack gap={2}>
        {visible.map((link) => {
          const monogram = link.platform.charAt(0).toUpperCase();
          if (link.type === "qr") {
            return (
              <button
                key={link.platform}
                type="button"
                className="qr-row-button"
                onClick={() => setSelectedQr(link)}
                aria-label={`Xem mã QR ${link.platform} của ${link.accountName}`}
              >
                <span className="social-row">
                  <QrThumb
                    src={link.qrImage}
                    alt={`Ảnh QR ${link.platform}`}
                  />
                  <span className="row-text">
                    <span className="row-title">{link.platform}</span>
                    <span className="row-sub">
                      Xem mã QR · {link.accountName}
                    </span>
                  </span>
                  <span className="row-affix" aria-hidden="true">
                    <QrCode size={18} />
                  </span>
                </span>
              </button>
            );
          }
          if (!isValidHttpUrl(link.url)) return null;
          return (
            <Link
              key={link.platform}
              href={link.url}
              isExternalLink
              isStandalone
            >
              <span className="social-row">
                <BrandMark monogram={monogram} />
                <span className="row-text">
                  <span className="row-title">{link.platform}</span>
                  <span className="row-sub">{link.accountName}</span>
                </span>
                <span className="row-affix" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </Link>
          );
        })}
      </VStack>
      <QrDialog
        link={selectedQr}
        isOpen={selectedQr !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedQr(null);
        }}
      />
    </VStack>
  );
}
