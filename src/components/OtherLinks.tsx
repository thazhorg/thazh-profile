import { ArrowUpRight } from "lucide-react";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import BrandMark from "./BrandMark";
import { isValidHttpUrl, otherLinks } from "@/data/profile";

/** Other links — personal websites and public resources from the config. */
export default function OtherLinks() {
  const visible = otherLinks.filter((link) => link.visible && isValidHttpUrl(link.url));

  return (
    <VStack gap={3}>
      <VStack gap={0}>
        <Text type="label" color="secondary" className="section-kicker">
          Website &amp; tài nguyên
        </Text>
        <Heading level={2} className="section-head">
          Liên kết khác
        </Heading>
        <Text color="secondary">
          Portfolio, blog, dự án và tài liệu công khai của mình.
        </Text>
      </VStack>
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
              <span className="row-affix" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </span>
          </Link>
        ))}
      </VStack>
    </VStack>
  );
}
