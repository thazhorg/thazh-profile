import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { VStack } from "@astryxdesign/core/VStack";
import BrandMark from "./BrandMark";
import { isValidHttpUrl, otherLinks } from "@/data/profile";

/** Other links — personal websites and public resources from the config. */
export default function OtherLinks() {
  const visible = otherLinks.filter((link) => link.visible && isValidHttpUrl(link.url));

  return (
    <VStack gap={3}>
      <Heading level={2}>Liên kết khác</Heading>
      <VStack gap={2}>
        {visible.map((link) => (
          <Link key={link.title} href={link.url} isExternalLink isStandalone>
            <span className="social-row">
              <BrandMark monogram={link.iconLabel} />
              <span className="row-text">
                <span className="row-title">{link.title}</span>
                {link.description ? (
                  <span className="row-sub">{link.description}</span>
                ) : null}
              </span>
            </span>
          </Link>
        ))}
      </VStack>
    </VStack>
  );
}
