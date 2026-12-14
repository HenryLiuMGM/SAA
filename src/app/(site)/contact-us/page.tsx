import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Suspense } from "react";
import { Blob } from "@/components/motion/floating";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import {
  ContactEnquiryForm,
  ContactEnquiryFormFallback,
} from "@/components/site/contact/contact-enquiry-form";
import { CentreMap, ContactDetails } from "@/components/site/contact-details";
import { lorem } from "@/lib/design";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Speak with the team at Speech Academy Asia Upper Thomson and M & A Education about programme options, availability or visiting our centre.",
  alternates: { canonical: "/contact-us" },
};

type Channel = {
  icon: LucideIcon;
  label: string;
  detail: string;
  href: string;
  external?: boolean;
  tone: { bg: string; fg: string };
};

const channels: Channel[] = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    detail: siteConfig.contact.phoneDisplay,
    href: buildWhatsAppUrl(),
    external: true,
    tone: { bg: "#b51232", fg: "#ffffff" },
  },
  {
    icon: Phone,
    label: "Call",
    detail: siteConfig.contact.phoneDisplay,
    href: siteConfig.contact.phoneHref,
    tone: { bg: "#ffe1e6", fg: "#7e0d24" },
  },
  {
    icon: Mail,
    label: "Email",
    detail: "Write to our team",
    href: siteConfig.contact.emailHref,
    tone: { bg: "#f6c3cc", fg: "#5e0a1b" },
  },
  {
    icon: MapPin,
    label: "Visit",
    detail: "215H Upper Thomson Rd",
    href: siteConfig.contact.mapsUrl,
    external: true,
    tone: { bg: "#7e0d24", fg: "#ffffff" },
  },
];

const nextSteps = ["We get back to you", "We talk it through", "Your child starts"];

export default function ContactUsPage() {
  logInfo("contact-us.view", {});

  return (
    <>
      <section className="mesh-hero fade-bottom relative isolate overflow-hidden pt-[calc(var(--header-h)+40px)] pb-14 sm:pb-20">
        <Blob className="-top-20 right-[-8%] size-[480px] opacity-70" color="var(--coral)" speed={-80} />
        <div className="shell relative">
          <p className="kicker">Contact us</p>
          <h1 className="mt-6 max-w-[12ch] text-cocoa">Let&rsquo;s talk about your child</h1>
          <p className="lede mt-6">{lorem.medium}</p>

          <ul className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {channels.map((channel, index) => (
              <li
                key={channel.label}
                className="animate-welcome-fade-up"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <a
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full min-h-[164px] flex-col justify-between gap-5 rounded-[28px] p-5 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:rotate-[-1.5deg] motion-reduce:transition-none sm:min-h-[180px] sm:rounded-[32px] sm:p-6"
                  style={{ background: channel.tone.bg, color: channel.tone.fg }}
                >
                  <span className="grid size-12 place-items-center rounded-full bg-white/90 text-brand transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110">
                    <channel.icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-heading text-[24px] leading-none font-semibold tracking-[-0.02em] sm:text-[28px]">
                      {channel.label}
                    </span>
                    <span className="mt-1.5 block text-[14px] opacity-85">{channel.detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Enquiry form" className="shell pt-14 pb-28 sm:pt-20 sm:pb-40">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Landing target for every "Enquire" button on the site */}
          <div id="enquire">
            <Suspense fallback={<ContactEnquiryFormFallback />}>
              <ContactEnquiryForm />
            </Suspense>
          </div>

          <div>
            <Reveal>
              <h2 className="text-cocoa">What happens next</h2>
            </Reveal>
            <Stagger as="ol" className="mt-8 grid gap-3">
              {nextSteps.map((step, index) => (
                <StaggerItem as="li" key={step} className="flex gap-4 rounded-[26px] bg-blush p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand font-heading text-[18px] font-semibold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-heading text-[19px] font-semibold text-cocoa">{step}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-cocoa-soft">{lorem.card}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="mt-10">
              <ContactDetails />
            </Reveal>
          </div>
        </div>
        <Reveal className="mt-14 lg:mt-20">
          <CentreMap className="h-[320px] rounded-[36px] sm:h-[420px] sm:rounded-[48px]" />
        </Reveal>
      </section>
    </>
  );
}
