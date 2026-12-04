"use client";

import { useState } from "react";
import { QrCode } from "lucide-react";

/**
 * Small QR preview thumbnail for a QR platform row.
 * The QR images are portrait posters, so the thumbnail is a white card
 * with the image fitted inside (contain). If there is no image, or it
 * fails to load (e.g. a host that blocks direct loading), a neutral
 * placeholder is shown instead of a broken image.
 */
export default function QrThumb({
  src,
  alt,
}: {
  src: string | null | undefined;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span className="qr-thumb qr-thumb-fallback" aria-hidden="true">
        <QrCode size={20} />
      </span>
    );
  }

  return (
    <span className="qr-thumb">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="qr-thumb-img"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
