"use client";

import { Download, QrCode } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { SocialLink } from "@/data/profile";

/**
 * Large-QR dialog for QR-code platforms.
 * - With a configured QR image: shows it large, the account name below,
 *   and a download button.
 * - Without one: shows a clear "add your QR image" placeholder and
 *   NEVER fabricates a QR code from a URL.
 */
export default function QrDialog({
  link,
  isOpen,
  onOpenChange,
}: {
  link: SocialLink | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}) {
  if (!link) return null;

  const fileName = `${link.platform.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-qr.png`;

  // AstryX Button has no `download` prop, so the download is triggered
  // with a temporary anchor element instead.
  const downloadQr = () => {
    if (!link.qrImage) return;
    const anchor = document.createElement("a");
    anchor.href = link.qrImage;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} width={420} purpose="info" padding={4}>
      <DialogHeader
        title={link.platform}
        subtitle={`Quét mã để kết nối · ${link.accountName}`}
        onOpenChange={onOpenChange}
      />
      <VStack gap={3} hAlign="center" paddingBlockStart={3}>
        {link.qrImage ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={link.qrImage}
              alt={`Mã QR ${link.platform} của ${link.accountName}`}
              className="qr-image"
              width={280}
              height={280}
            />
            <Text weight="medium">{link.accountName}</Text>
            <Button
              label="Tải QR về máy"
              icon={<Download size={18} />}
              onClick={downloadQr}
              variant="secondary"
            />
          </>
        ) : (
          <>
            <span className="qr-placeholder" aria-hidden="true">
              <QrCode size={64} />
            </span>
            <Text weight="medium">Chưa có ảnh QR cho {link.platform}.</Text>
            <Text type="supporting" color="secondary" justify="center">
              Chủ website cần tải ảnh QR của tài khoản lên thư mục public/qr/
              rồi cập nhật qrImage trong src/data/profile.ts.
            </Text>
            <Text color="secondary">{link.accountName}</Text>
          </>
        )}
      </VStack>
    </Dialog>
  );
}
