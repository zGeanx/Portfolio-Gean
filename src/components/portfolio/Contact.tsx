import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { buttonClasses, buttonIconNudge } from "@/components/ui/button-styles";
import { links } from "@/data/portfolio";
import { useCopyEmail } from "@/hooks/useCopyEmail";
import { useLanguage } from "@/i18n/LanguageProvider";
import { createContactSchema, sendContactMessage, type ContactFormData } from "@/lib/contact";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

const channelRow =
  "group/row flex min-h-16 w-full min-w-0 items-center gap-4 border-t border-abyss-border py-3 text-left transition-[border-color,transform] duration-150 active:scale-[0.99] hover:border-abyss-foreground";

function Channel({
  icon: Icon,
  label,
  value,
  action,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  action: ReactNode;
}) {
  return (
    <>
      <Icon className="h-5 w-5 shrink-0 text-abyss-muted" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-[0.9375rem] leading-snug text-abyss-muted">{label}</span>
        <span className="block truncate leading-snug font-semibold">{value}</span>
      </span>
      <span
        className="shrink-0 text-abyss-muted transition-[color,transform] duration-200 ease-out group-hover/row:text-abyss-foreground"
        aria-hidden
      >
        {action}
      </span>
    </>
  );
}

const fieldClasses = (hasError: boolean) =>
  cn(
    "w-full rounded-xl border bg-abyss px-4 text-base text-abyss-foreground transition-[border-color,box-shadow] duration-150 placeholder:text-abyss-muted/85 focus:outline-none focus-visible:outline-none disabled:opacity-60",
    hasError
      ? "border-alert focus:ring-3 focus:ring-alert/35"
      : "border-border-strong hover:border-abyss-muted focus:border-signal focus:ring-3 focus:ring-signal/35",
  );

const errorText = "text-[0.9375rem] text-alert";

export function Contact() {
  const { messages } = useLanguage();
  const { contact } = messages;
  const { copied, copyEmail } = useCopyEmail();
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const successHeading = useRef<HTMLHeadingElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const formOpenedAt = useRef(Date.now());
  const schema = useMemo(() => createContactSchema(contact.validation), [contact.validation]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  useEffect(() => {
    if (formStatus === "success") successHeading.current?.focus();
  }, [formStatus]);

  const onSubmit = async (data: ContactFormData) => {
    setFormStatus("submitting");
    try {
      await sendContactMessage({
        data: {
          ...data,
          website: honeypot.current?.value ?? "",
          startedAt: formOpenedAt.current,
        },
      });
      setFormStatus("success");
      reset();
    } catch (error) {
      console.error("[Contact] Erro ao enviar:", error);
      setFormStatus("error");
    }
  };

  // No Safari, com o celular deitado, o foco no campo com erro não rola a página até ele.
  const showInvalidField = () => {
    setTimeout(() => document.activeElement?.scrollIntoView({ block: "center" }), 50);
  };

  const submitOnShortcut = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && formStatus !== "submitting") {
      event.preventDefault();
      void handleSubmit(onSubmit, showInvalidField)();
    }
  };

  const isSubmitting = formStatus === "submitting";

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="on-abyss relative bg-abyss text-abyss-foreground"
    >
      <div className="shell grid gap-10 pt-8 pb-16 md:pt-14 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <div>
          <h2 id="contato-title" className="section-title md:text-[clamp(3rem,5.4vw,5rem)]">
            {contact.title}
          </h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-pretty text-abyss-muted">
            {contact.text}
          </p>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            className={buttonClasses("solid", "md", "mt-7 max-sm:w-full")}
          >
            <SiWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
            {contact.whatsapp}
            <span className="sr-only">({messages.opensNewTab})</span>
          </a>

          <h3 className="sr-only">{contact.channelsLabel}</h3>
          <ul className="mt-8 border-b border-abyss-border md:mt-11">
            <li>
              <button type="button" onClick={copyEmail} className={channelRow}>
                <Channel
                  icon={Mail}
                  label={contact.email}
                  value={links.email}
                  action={
                    <>
                      <span className="sr-only">{contact.copyAria}</span>
                      <span className="icon-swap">
                        <Copy data-active={!copied} />
                        <Check data-active={copied} className="text-signal" />
                      </span>
                    </>
                  }
                />
              </button>
            </li>
            {[
              { label: "LinkedIn", value: "Gean Luca", icon: Linkedin, href: links.linkedin },
              { label: "GitHub", value: links.githubHandle, icon: Github, href: links.github },
              {
                label: contact.resume,
                value: contact.resumeDetail,
                icon: FileText,
                href: messages.resumeFile,
              },
            ].map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={channelRow}
                >
                  <Channel
                    icon={channel.icon}
                    label={channel.label}
                    value={channel.value}
                    action={
                      <ArrowUpRight className="h-[1.125rem] w-[1.125rem] transition-transform duration-200 ease-out group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5" />
                    }
                  />
                  <span className="sr-only">({messages.opensNewTab})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="" className="self-start rounded-3xl bg-abyss-raised p-5 sm:p-8 lg:p-10">
          {formStatus === "success" ? (
            <div key="success" className="fade-swap flex flex-col items-start gap-6 py-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-signal text-signal-foreground">
                <svg
                  viewBox="0 0 24 24"
                  className="check-draw h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
                </svg>
              </span>
              <div>
                <h3
                  ref={successHeading}
                  tabIndex={-1}
                  className="font-display text-3xl font-semibold tracking-[-0.02em]"
                >
                  {contact.successTitle}
                </h3>
                <p className="mt-3 max-w-[48ch] text-abyss-muted">{contact.successText}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  formOpenedAt.current = Date.now();
                  setFormStatus("idle");
                }}
                className={buttonClasses(
                  "outline",
                  "sm",
                  "border-abyss-muted text-abyss-foreground hover:border-abyss-foreground hover:bg-white/5",
                )}
              >
                {contact.sendAnother}
              </button>
            </div>
          ) : (
            <form key="form" onSubmit={handleSubmit(onSubmit, showInvalidField)} noValidate>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-auto left-[-9999px] h-px w-px overflow-hidden"
              >
                <label htmlFor="contact-hp">Não preencha este campo</label>
                <input
                  ref={honeypot}
                  id="contact-hp"
                  name="contact_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                {contact.formTitle}
              </h3>

              {formStatus === "error" && (
                <div
                  role="alert"
                  className="fade-swap mt-5 rounded-xl border border-alert bg-alert/10 p-4"
                >
                  <p className="font-semibold">{contact.errorTitle}</p>
                  <p className="mt-1 text-abyss-muted">{contact.errorDescription}</p>
                </div>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="grid content-start gap-2">
                  <label htmlFor="contact-name" className="font-medium">
                    {contact.name}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    disabled={isSubmitting}
                    placeholder={contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                    className={cn(fieldClasses(Boolean(errors.name)), "min-h-13")}
                  />
                  {errors.name && (
                    <p id="name-error" className={errorText}>
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="grid content-start gap-2">
                  <label htmlFor="contact-email" className="font-medium">
                    {contact.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    enterKeyHint="next"
                    spellCheck={false}
                    disabled={isSubmitting}
                    placeholder={contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                    className={cn(fieldClasses(Boolean(errors.email)), "min-h-13")}
                  />
                  {errors.email && (
                    <p id="email-error" className={errorText}>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-2 sm:col-span-2">
                  <label htmlFor="contact-message" className="font-medium">
                    {contact.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    autoComplete="off"
                    autoCapitalize="sentences"
                    enterKeyHint="send"
                    onKeyDown={submitOnShortcut}
                    disabled={isSubmitting}
                    placeholder={contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    {...register("message")}
                    className={cn(
                      fieldClasses(Boolean(errors.message)),
                      "resize-y py-3.5 leading-relaxed max-md:resize-none",
                    )}
                  />
                  {errors.message && (
                    <p id="message-error" className={errorText}>
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className={buttonClasses("primary", "md", "w-full sm:w-auto")}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      {contact.sending}
                    </>
                  ) : (
                    <>
                      {contact.submit}
                      <Send className={buttonIconNudge} aria-hidden />
                    </>
                  )}
                </button>
                <span className="hidden text-[0.9375rem] text-abyss-muted lg:inline">
                  {contact.shortcutHint}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
