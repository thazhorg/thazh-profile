"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, QrCode } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { SocialLink } from "@/data/profile";

/**
 * Large-QR dialog for QR-code platforms.
 * - With a configured QR image: shows the full portrait poster (contain,
 *   white card), the account name below, and a download button.
 * - If the image fails to load (e.g. the WeChat URL, which redirects to
 *   an InfinityFree 403 page): shows a clear error state instead of a
 *   broken image, with an option to open the image in a new tab.
 * - Without a configured image: shows an "add your QR image" placeholder
 *   and NEVER fabricates a QR code from a URL.
 *
 * Download uses fetch-as-blob, because a plain <a download> to a
 * cross-origin URL does not reliably force a download. If the fetch
 * fails (403 / CORS), the image is opened in a new tab instead and the
 * user is told so — download success is never claimed when it did not
 * happen.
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
  const [imageFailed, setImageFailed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadFailed, setDownloadFailed] = useState(false);

  // Reset the per-image state whenever a different QR is opened.
  useEffect(() => {
    setImageFailed(false);
    setDownloading(false);
    setDownloadFailed(false);
  }, [link?.qrImage]);

  if (!link) return null;

  const fileName = `${link.platform.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-qr.png`;

  const openInNewTab = () => {
    if (!link.qrImage) return;
    window.open(link.qrImage, "_blank", "noopener,noreferrer");
  };

  const downloadQr = async () => {
    if (!link.qrImage || downloading) return;
    setDownloading(true);
    setDownloadFailed(false);
    try {
      const response = await fetch(link.qrImage, { mode: "cors" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      // Cross-origin fetch failed (e.g. 403 / no CORS headers) — fall
      // back to opening the image in a new tab so the user can save it.
      setDownloadFailed(true);
      openInNewTab();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} width={440} purpose="info" padding={4}>
      <DialogHeader
        title={link.platform}
        subtitle={`Quét mã để kết nối · ${link.accountName}`}
        onOpenChange={onOpenChange}
      />
      <VStack gap={3} hAlign="center" paddingBlockStart={3}>
        {link.qrImage ? (
          imageFailed ? (
            <>
              <span className="qr-error">
                <QrCode size={40} aria-hidden="true" />
                <Text weight="medium">Không tải được ảnh QR.</Text>
                <Text type="supporting" color="secondary" justify="center">
                  Đường dẫn ảnh QR của {link.platform} hiện không cho tải
                  trực tiếp từ trình duyệt. Bạn có thể thử mở ảnh trong tab
                  mới để xem hoặc lưu lại.
                </Text>
              </span>
              <Text weight="medium">{link.accountName}</Text>
              <Button
                label="Mở ảnh trong tab mới"
                icon={<ExternalLink size={18} />}
                onClick={openInNewTab}
                variant="secondary"
              />
            </>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={link.qrImage}
                alt={`Mã QR ${link.platform} của ${link.accountName}`}
                className="qr-image"
                onError={() => setImageFailed(true)}
              />
              <Text weight="medium">{link.accountName}</Text>
              <Button
                label={downloading ? "Đang tải…" : "Tải QR về máy"}
                icon={<Download size={18} />}
                onClick={() => void downloadQr()}
                variant="secondary"
                isDisabled={downloading}
              />
              {downloadFailed ? (
                <Text type="supporting" color="secondary" justify="center">
                  Không tải trực tiếp được — đã mở ảnh trong tab mới, bạn có
                  thể lưu ảnh từ đó.
                </Text>
              ) : null}
            </>
          )
        ) : (
          <>
            <span className="qr-placeholder" aria-hidden="true">
              <QrCode size={64} />
            </span>
            <Text weight="medium">Chưa có ảnh QR cho {link.platform}.</Text>
            <Text type="supporting" color="secondary" justify="center">
              Chủ website cần cập nhật qrImage trong src/data/profile.ts với
              ảnh QR của tài khoản.
            </Text>
            <Text color="secondary">{link.accountName}</Text>
          </>
        )}
      </VStack>
    </Dialog>
  );
}
