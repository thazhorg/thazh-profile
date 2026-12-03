"use client";

import { useState } from "react";
import { QrCode } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import BrandMark from "./BrandMark";
import QrDialog from "./QrDialog";
import { isValidHttpUrl, socialLinks, type SocialLink } from "@/data/profile";

/**
 * Social links — all 13 platforms from the profile config.
 * URL platforms open in a new tab (AstryX Link with isExternalLink adds
 * the external indicator and safe rel tokens). QR platforms open the
 * large-QR dialog.
 */
export default function SocialLinks() {
  const [selectedQr, setSelectedQr] = useState<SocialLink | null>(null);
  const visible = socialLinks.filter((link) => link.visible);

  return (
    <VStack gap={3}>
      <Heading level={2}>Mạng xã hội</Heading>
      <Text color="secondary">
        Nhấn vào một nền tảng để mở liên kết, hoặc xem mã QR đối với các nền
        tảng dùng QR.
      </Text>
      <VStack gap={2}>
        {visible.map((link) => {
          const monogram = link.platform.charAt(0).toUpperCase();
          if (link.type === "qr") {
            return (
              <Button
                key={link.platform}
                label={`${link.platform} · ${link.accountName}`}
                icon={<QrCode size={18} />}
                onClick={() => setSelectedQr(link)}
                variant="secondary"
                width="100%"
              />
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
