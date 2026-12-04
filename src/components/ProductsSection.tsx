import { Package } from "lucide-react";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Heading } from "@astryxdesign/core/Heading";
import { Stack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { comingSoonPlaceholderCount, products } from "@/data/profile";

/**
 * Products & Services. The catalogue is empty by design (see
 * src/data/profile.ts): the section shows "Đang cập nhật" (Coming Soon)
 * with neutral placeholder cards and NO fake products or unconfirmed
 * info. When real products are added to `products`, they render here.
 */
export default function ProductsSection() {
  return (
    <VStack gap={3}>
      <VStack gap={0}>
        <Text type="label" color="secondary" className="section-kicker">
          Sản phẩm &amp; dịch vụ
        </Text>
        <Stack direction="horizontal" gap={2} vAlign="center">
          <Heading level={2} className="section-head">
            Products &amp; Services
          </Heading>
          <Badge variant="neutral" label="Đang cập nhật" />
        </Stack>
      </VStack>
      <EmptyState
        title="Đang cập nhật"
        description="Sản phẩm và dịch vụ cá nhân đang được chuẩn bị. Khu vực này sẽ cập nhật khi có sản phẩm hoàn thiện."
        icon={<Package size={32} aria-hidden="true" />}
        headingLevel={3}
      />
      <VStack gap={2}>
        {Array.from({ length: comingSoonPlaceholderCount }).map((_, index) => (
          <Card key={`coming-soon-${index}`} variant="muted" padding={3}>
            <Stack direction="horizontal" gap={2} vAlign="center">
              <Package size={20} aria-hidden="true" />
              <VStack gap={0}>
                <Text weight="semibold">Sản phẩm sắp ra mắt</Text>
                <Text type="supporting" color="secondary">
                  Chưa có thông tin — sẽ cập nhật khi hoàn thiện.
                </Text>
              </VStack>
            </Stack>
          </Card>
        ))}
      </VStack>
      {products.length > 0 ? (
        <Text type="supporting" color="secondary">
          {products.length} sản phẩm đã được thêm trong cấu hình.
        </Text>
      ) : null}
    </VStack>
  );
}
