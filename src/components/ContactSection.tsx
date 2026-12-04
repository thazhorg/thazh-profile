"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Link } from "@astryxdesign/core/Link";
import { Stack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { contactEmails } from "@/data/profile";

/** Contact emails: mailto link + copy-to-clipboard with success feedback. */
export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API unavailable (non-secure context, etc.) — fallback.
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedEmail(email);
    window.setTimeout(() => {
      setCopiedEmail((current) => (current === email ? null : current));
    }, 2000);
  };

  return (
    <VStack gap={3}>
      <VStack gap={0}>
        <Text type="label" color="secondary" className="section-kicker">
          Liên hệ trực tiếp
        </Text>
        <Heading level={2} className="section-head">
          Liên hệ
        </Heading>
        <Text color="secondary">
          Nhấn vào email để mở ứng dụng thư, hoặc sao chép nhanh bằng nút
          bên phải.
        </Text>
      </VStack>
      <VStack gap={2}>
        {contactEmails.map((contact) => {
          const copied = copiedEmail === contact.email;
          return (
            <Card key={contact.label} padding={3}>
              <Stack direction="horizontal" gap={2} vAlign="center" hAlign="between">
                <VStack gap={0}>
                  <Text type="label" color="secondary">
                    {contact.label}
                  </Text>
                  <Link href={`mailto:${contact.email}`}>{contact.email}</Link>
                </VStack>
                <IconButton
                  label={copied ? `Đã sao chép ${contact.label}` : `Sao chép ${contact.label}`}
                  icon={copied ? <Check size={18} /> : <Copy size={18} />}
                  tooltip={copied ? "Đã sao chép" : "Sao chép email"}
                  variant="ghost"
                  onClick={() => void copyEmail(contact.email)}
                />
              </Stack>
              <span aria-live="polite">
                {copied ? (
                  <Text type="supporting">
                    <Mail size={14} aria-hidden="true" /> Đã sao chép vào clipboard.
                  </Text>
                ) : null}
              </span>
            </Card>
          );
        })}
      </VStack>
    </VStack>
  );
}
