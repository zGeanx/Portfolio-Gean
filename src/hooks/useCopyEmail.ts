import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { links } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { useLanguage } from "@/i18n/LanguageProvider";
import { prefersReducedMotion } from "@/lib/utils";

export function useCopyEmail() {
  const { messages } = useLanguage();
  const isMobile = useIsMobile();
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  const copyEmail = async () => {
    const toastPosition = isMobile ? "top-center" : "bottom-center";
    try {
      await navigator.clipboard.writeText(links.email);
      if (isMobile && !prefersReducedMotion() && typeof navigator.vibrate === "function") {
        try {
          navigator.vibrate(10);
        } catch {
          // Ignore platforms/contexts that disallow vibration
        }
      }
      setCopied(true);
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
      toast.success(messages.contact.copiedTitle, {
        id: "copy-email",
        position: toastPosition,
        description: messages.contact.copiedDescription,
      });
    } catch {
      toast.error(messages.contact.copyErrorTitle, {
        id: "copy-email",
        position: toastPosition,
        description: messages.contact.copyErrorDescription,
      });
    }
  };

  return { copied, copyEmail, email: links.email };
}
