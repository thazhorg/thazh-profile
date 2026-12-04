import { Divider } from "@astryxdesign/core/Divider";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import ContactSection from "@/components/ContactSection";
import OtherLinks from "@/components/OtherLinks";
import ProductsSection from "@/components/ProductsSection";
import ProfileHeader from "@/components/ProfileHeader";
import Reveal from "@/components/Reveal";
import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/profile";

/**
 * Home page — a single centered column (mobile-first, max 640px).
 * Sections are stacked in reading order, following the stacked-section
 * frame of the AstryX "settings" page template (the closest template to
 * this page; its app-shell navigation was not appropriate here).
 * Server Component: all interactive parts live in client components.
 */
export default function HomePage() {
  return (
    <VStack as="main" gap={6} maxWidth={680} className="page-shell">
      <ProfileHeader />
      <Divider />
      <Reveal>
        <SocialLinks />
      </Reveal>
      <Divider />
      <Reveal>
        <OtherLinks />
      </Reveal>
      <Divider />
      <Reveal>
        <ContactSection />
      </Reveal>
      <Divider />
      <Reveal>
        <ProductsSection />
      </Reveal>
      <Text type="supporting" color="secondary" justify="center">
        © 2026 {profile.displayName} · Trang cá nhân độc lập — không phụ thuộc
        nền tảng Link-in-bio.
      </Text>
    </VStack>
  );
}
