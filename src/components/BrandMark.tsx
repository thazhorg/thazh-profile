/**
 * Monogram tile used where a platform has no logo bundled with the site.
 *
 * This is intentionally NOT an official brand logo — it is a plain initial
 * letter in a neutral tile. No brand artwork is claimed or reproduced.
 */
export default function BrandMark({ monogram }: { monogram: string }) {
  return (
    <span className="brand-mark" aria-hidden="true">
      {monogram}
    </span>
  );
}
