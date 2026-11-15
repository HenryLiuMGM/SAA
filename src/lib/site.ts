/**
 * Site config sourced from the live website
 * https://www.speechacademyasiaupperthomson.com/
 * Cross-checked with Website Revamp Brief R1 contact block.
 */

export const siteConfig = {
  brands: {
    primary: {
      name: "Speech Academy Asia Upper Thomson",
      shortName: "SAA-UT",
      logoSrc: "/SAALogoTransparent.png",
      /** White mark on transparent plate for dark footer */
      logoFooterSrc: "/SAALogoFooter.png",
      logoAlt: "Speech Academy Asia Upper Thomson",
    },
    partner: {
      name: "M & A Education",
      shortName: "M&A",
      logoSrc: "/MandALogoTransparent.png",
      logoAlt: "M & A Education",
    },
  },
  collaboration:
    "Speech Academy Asia Upper Thomson, in collaboration with M & A Education.",
  contact: {
    /** Digits only for wa.me / api.whatsapp.com — from live site */
    whatsappE164: "6580167159",
    phoneDisplay: "+65 8016 7159",
    phoneHref: "tel:+6580167159",
    email: "admin@speechacademyasiaupperthomson.com",
    emailHref:
      "mailto:admin@speechacademyasiaupperthomson.com?subject=Enquiry%20About%20Your%20Programmes",
    address: "215H Upper Thomson Rd, Singapore 574349",
    nearestMrt: "Upper Thomson (TEL)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=215H+Upper+Thomson+Rd+Singapore+574349",
    /** Centre opening hours from live site footer */
    hours: [
      { day: "Monday", time: "9:30 am–6:30 pm" },
      { day: "Tuesday", time: "9:30 am–8:30 pm" },
      { day: "Wednesday", time: "11:30 am–6:30 pm" },
      { day: "Thursday", time: "9:30 am–6:30 pm" },
      { day: "Friday", time: "9:30 am–6:30 pm" },
      { day: "Saturday", time: "9:30 am–3:30 pm" },
      { day: "Sunday", time: "1:30 pm–5:30 pm" },
    ],
  },
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1C15Zk42ER/?mibextid=wwXIfr",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/speechacademyasiaupperthomson",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@speechacademyuppthomson",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@speechacademyasiaupperthomson",
    },
  ],
  /** Holiday Programmes only while a campaign is active */
  holidayProgrammesEnabled: false,
} as const;

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

export function getPrimaryNav(): NavItem[] {
  const items: NavItem[] = [
    { label: "Home", href: "/" },
    /** Placeholder `#` while standalone pages are paused — avoids section jumps. */
    { label: "Our Programmes", href: "#" },
    {
      label: "Inside Our World",
      children: [
        { label: "About Us", href: "#" },
        { label: "The Inside Story", href: "#" },
        { label: "Through Our Lens", href: "#" },
      ],
    },
    { label: "Getting Started", href: "#" },
    { label: "Contact Us", href: "#" },
  ];

  if (siteConfig.holidayProgrammesEnabled) {
    items.splice(2, 0, {
      label: "Holiday Programmes",
      href: "/holiday-programmes",
    });
  }

  return items;
}

export const footerLinkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Our Programmes", href: "#" },
      { label: "Getting Started", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
  {
    title: "Inside Our World",
    links: [
      { label: "About Us", href: "#" },
      { label: "The Inside Story", href: "#" },
      { label: "Through Our Lens", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy Notice", href: "/privacy" }],
  },
] as const;
