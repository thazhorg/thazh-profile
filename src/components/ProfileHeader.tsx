import { BadgeCheck } from "lucide-react";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Stack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { Tooltip } from "@astryxdesign/core/Tooltip";
import { VStack } from "@astryxdesign/core/VStack";
import { getDisplayBio, profile } from "@/data/profile";

/**
 * Profile hero: avatar, display name, verified badge, username, bio.
 * The avatar is a real remote photo (see profile.avatarSrc) with the
 * local placeholder as fallback; it sits in a soft ring/shadow so the
 * portrait reads clearly on light and dark themes.
 */
export default function ProfileHeader() {
  const bio = getDisplayBio();

  return (
    <Card elevation="low" padding={5} className="hero-card">
      <VStack gap={3} hAlign="center">
        <span className="avatar-ring">
          <Avatar
            src={profile.avatarSrc}
            fallbackSrc="/avatar.png"
            name={profile.displayName}
            alt={profile.avatarAlt}
            size={144}
            shape="circle"
          />
        </span>
        <Stack direction="horizontal" gap={1} vAlign="center" hAlign="center">
          <Heading level={1}>{profile.displayName}</Heading>
          {profile.verified ? (
            <Tooltip
              content="Đã xác minh trên website này — không phải xác minh của mạng xã hội."
              placement="above"
            >
              <span
                className="verified-badge"
                role="img"
                aria-label="Hồ sơ đã xác minh trên website này"
              >
                <BadgeCheck size={22} aria-hidden="true" />
              </span>
            </Tooltip>
          ) : null}
        </Stack>
        <Text color="secondary" weight="medium">
          {profile.username}
        </Text>
        <Text as="p" justify="center">
          {bio.text}
        </Text>
        <Text type="supporting" color="secondary">
          {bio.length}/{bio.max} ký tự
        </Text>
        <Text type="supporting" color="secondary" justify="center">
          Dấu xanh chỉ thể hiện hồ sơ đã xác minh trên website này, không
          phải xác minh của nền tảng mạng xã hội.
        </Text>
      </VStack>
    </Card>
  );
}
