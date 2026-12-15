import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/editorial/blocks";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { ArrowRight } from "@/components/editorial/icons";
import { Lines } from "@/components/editorial/lines";
import { PageHero } from "@/components/editorial/page-hero";
import { PortraitPlaceholder } from "@/components/editorial/portrait-placeholder";
import { Scribble } from "@/components/editorial/scribble";
import { programmes } from "@/lib/programmes";
import { siteConfig } from "@/lib/site";

const launching = programmes.filter((item) =>
  item.availabilityLabel.startsWith("Launching"),
);
const openCount = programmes.length - launching.length;

const partners = [
  {
    ...siteConfig.brands.primary,
    width: 114,
    height: 48,
    className: "h-14",
    body: "The centre you visit. We teach public speaking and confidence classes for children and teens, in English and Chinese.",
  },
  {
    ...siteConfig.brands.partner,
    width: 92,
    height: 44,
    className: "h-13",
    body: "Our partner in widening the range, from early learning and academic support to leadership, innovation and digital marketing.",
  },
];

const principles = [
  {
    title: "Guided practice",
    body: "Learners try, get feedback and try again, so speaking up starts to feel normal.",
    image: {
      src: "/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg",
      alt: "Two learners practising a conversation",
    },
    shape: "rounded-[32px] rounded-tr-[150px]",
  },
  {
    title: "A suitable starting point",
    body: "We look at age, interests, abilities and goals before suggesting a programme or level.",
    image: {
      src: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg",
      alt: "An educator explaining an idea at the whiteboard",
    },
    shape: "pebble-arch",
  },
  {
    title: "Purposeful application",
    body: "Lessons lead somewhere real: a presentation, a school task, a competition speech or a project.",
    image: {
      src: "/images/site/vibrant-left.webp",
      alt: "Two learners on stage with their speaking trophies",
    },
    shape: "rounded-[32px] rounded-bl-[150px]",
  },
];

const founder = { name: "Ming Yang Chan", title: "Founder & Director" };

/** Placeholders until the client sends approved names, roles and portraits. */
const team = [
  { tone: "blush", shape: "pebble-arch" },
  { tone: "brand", shape: "rounded-[32px] rounded-tr-[130px]" },
  { tone: "stone", shape: "rounded-[32px] rounded-tl-[130px]" },
  { tone: "blush", shape: "pebble-arch" },
] as const;

export function AboutPage() {
  return (
    <>
      <PageHero
        lines={[
          "About our",
          "learning",
          <Scribble key="s" auto delay={1000}>
            community
          </Scribble>,
        ]}
        lede="Get to know Speech Academy Asia Upper Thomson and our collaboration with M & A Education, bringing together communication, early learning, academic support and future skills."
        photos={[
          {
            src: "/images/site/discover-our-story-2.webp",
            alt: "Students presenting at the June showcase",
            className: "pebble-c top-0 right-0 h-[390px] w-[84%]",
          },
          {
            src: "/images/site/vibrant-journey-bottom-left-resized.webp",
            alt: "Two young learners sharing a script",
            className:
              "pebble-arch bottom-0 left-0 h-[240px] w-[40%] border-[6px] border-white",
            imageClassName: "object-[78%_50%]",
          },
        ]}
        phonePhoto
        doodle={{
          variant: "speech",
          className: "top-0 left-[2%] w-28 -scale-x-100",
        }}
      />

      {/* Who we are */}
      <section
        className="ed-container grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"
        aria-labelledby="who-heading"
      >
        <Lines
          id="who-heading"
          className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
          lines={["Who we are"]}
        />
        <div>
          <p
            className="ed-lead text-[clamp(1.4rem,2.2vw,1.9rem)] text-ink"
            suppressHydrationWarning
            data-reveal="fade"
          >
            We are a learning centre at 215H Upper Thomson Road. Children, teens and adults come here to
            find their voice, strengthen their schoolwork and learn skills they’ll keep using.
          </p>
          <ul
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5"
            suppressHydrationWarning
            data-reveal="stagger"
          >
            {partners.map((partner) => (
              <li
                key={partner.name}
                className="rounded-[28px] border border-line p-7 sm:p-8"
              >
                <Image
                  src={partner.logoSrc}
                  alt=""
                  width={partner.width}
                  height={partner.height}
                  className={`${partner.className} w-auto object-contain`}
                />
                <h3 className="mt-7 font-display text-[1.5rem] leading-[1.15] text-ink">
                  {partner.name}
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                  {partner.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Collaboration */}
      <section className="ed-container" aria-labelledby="collaboration-heading">
        <div className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,56px)] bg-brand px-6 py-14 text-white sm:px-14 sm:py-20 lg:px-20">
          <span
            aria-hidden
            className="pebble-b absolute -right-24 -bottom-32 -z-10 size-[340px] bg-white/8 sm:size-[460px]"
          />
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <Lines
                id="collaboration-heading"
                className="ed-display text-[clamp(2.2rem,4.8vw,4.25rem)]"
                lines={["Our", "collaboration"]}
              />
              <p
                className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-white/85"
                suppressHydrationWarning
                data-reveal="fade"
              >
                Working with M &amp; A Education lets us offer more under one roof: early learning, academic
                coaching, leadership, innovation and digital marketing, alongside our public speaking
                classes. Two new programmes launch in January 2027. Ask our team about start dates.
              </p>
            </div>
            <div
              className="self-end"
              suppressHydrationWarning
              data-reveal="fade"
            >
              <Link
                href="/our-programmes"
                className="group flex items-center justify-between gap-6 border-t border-white/25 py-6"
              >
                <span>
                  <span className="block text-[15px] text-white/85">
                    Open for enquiries
                  </span>
                  <span className="mt-1 block font-display text-[1.75rem] leading-[1.1]">
                    {openCount} programmes
                  </span>
                </span>
                <RoundArrow />
              </Link>
              <div className="border-t border-white/25 pt-6">
                <p className="text-[15px] text-white/85">
                  Launching January 2027
                </p>
                <ul className="mt-2">
                  {launching.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/programmes/${item.slug}`}
                        className="group flex items-center justify-between gap-6 py-2.5"
                      >
                        <span className="font-display text-[1.5rem] leading-[1.15]">
                          {item.title.split(":")[0]}
                        </span>
                        <RoundArrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's message */}
      <section
        className="ed-container grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-24"
        aria-labelledby="founder-heading"
      >
        <div className="relative mx-auto w-full max-w-[400px]">
          <div
            className="pebble-arch relative aspect-[4/5] overflow-hidden bg-[#fbe4e7]"
            suppressHydrationWarning
            data-reveal="curtain"
          >
            <Image
              src="/images/site/ming-yang-chan.webp"
              alt={`${founder.name}, ${founder.title}`}
              fill
              sizes="(min-width: 1024px) 400px, 90vw"
              className="object-cover object-bottom"
            />
          </div>
          <Doodle
            variant="burst"
            className="-top-2 right-2 w-16 lg:-right-4 lg:w-20"
          />
        </div>
        <div>
          <Lines
            id="founder-heading"
            className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
            lines={[
              "A message from",
              <>
                our{" "}
                <Scribble key="s" variant="swash">
                  founder
                </Scribble>
              </>,
            ]}
          />
          <div
            className="mt-8 grid max-w-[60ch] gap-5 text-[17px] leading-relaxed text-ink-soft"
            suppressHydrationWarning
            data-reveal="fade"
          >
            <p className="ed-lead text-[1.45rem] text-ink">
              At Speech Academy Asia Upper Thomson, we believe that every child
              has a unique voice waiting to be nurtured.
            </p>
            <p>
              Our mission is to provide a balanced learning environment that
              builds strong communication skills while developing character and
              confidence.
            </p>
            <p>
              Through structured training and personalised guidance, we empower
              our students to express themselves clearly, think critically, and
              shine in every stage of life.
            </p>
          </div>
          <p
            className="mt-8 border-t border-line pt-6 text-[16px] text-ink"
            suppressHydrationWarning
            data-reveal="fade"
          >
            <span className="block font-display text-[1.5rem] leading-[1.2]">
              {founder.name}
            </span>
            <span className="mt-1 block text-ink-soft">{founder.title}</span>
          </p>
        </div>
      </section>

      {/* Approach */}
      <section
        className="rounded-[clamp(28px,4vw,56px)] bg-blush py-20 sm:py-28"
        aria-labelledby="approach-heading"
      >
        <div className="ed-container">
          <Lines
            id="approach-heading"
            className="ed-display max-w-[14ch] text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
            lines={[
              "How learning",
              <>
                takes{" "}
                <Scribble key="s" variant="circle">
                  shape
                </Scribble>
              </>,
            ]}
          />
          <ul className="mt-12 grid gap-12 sm:mt-16 md:grid-cols-3 md:gap-6 lg:gap-8">
            {principles.map((item, index) => (
              <li
                key={item.title}
                className={index === 1 ? "md:mt-16" : undefined}
              >
                <EdImage
                  src={item.image.src}
                  alt={item.image.alt}
                  sizes="(min-width: 768px) 60vw, 130vw"
                  parallax={5}
                  delay={index * 120}
                  className={`${item.shape} aspect-[4/5] max-md:aspect-[5/4]`}
                />
                <h3 className="mt-6 font-display text-[1.75rem] leading-[1.12] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-[40ch] text-[16px] leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section
        className="ed-container py-24 sm:py-32"
        aria-labelledby="team-heading"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <Lines
            id="team-heading"
            className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
            lines={[
              <>
                Meet the <Scribble key="s">team</Scribble>
              </>,
            ]}
          />
          <p
            className="max-w-sm text-[16px] leading-relaxed text-ink-soft"
            suppressHydrationWarning
            data-reveal="fade"
          >
            The educators who plan the lessons, listen closely and give the feedback.
          </p>
        </div>
        <ul
          className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6"
          suppressHydrationWarning
          data-reveal="stagger"
        >
          {team.map((member, index) => (
            <li key={index}>
              <PortraitPlaceholder
                tone={member.tone}
                className={`${member.shape} aspect-[4/5]`}
              />
              <h3 className="mt-5 font-display text-[1.4rem] leading-[1.15] text-ink">
                Educator’s name
              </h3>
              <p className="mt-1 text-[15px] text-ink-soft">
                Role to be confirmed
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Centre */}
      <section className="ed-container pb-8" aria-labelledby="centre-heading">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <Lines
            id="centre-heading"
            className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
            lines={["A glimpse of", "our centre"]}
          />
          <Link
            href="/through-our-lens"
            className="ed-link"
            suppressHydrationWarning
            data-reveal="fade"
          >
            See more through our lens
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
          <EdImage
            src="/images/site/discover-out-story.webp"
            alt="Learners cheering outside the Speech Academy Asia Upper Thomson centre"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="col-span-2 aspect-[4/3] rounded-[32px] rounded-tl-[130px] lg:col-span-7 lg:aspect-auto lg:h-[560px]"
          />
          <div className="col-span-2 grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-5 lg:grid-cols-1">
            <EdImage
              src="/images/site/whatsapp-image-2026-10-21-at-1-06-53-pm-1.jpeg"
              alt="Three learners listening during a class discussion"
              sizes="(min-width: 1024px) 42vw, 70vw"
              delay={120}
              className="aspect-square rounded-[32px] lg:aspect-auto lg:h-[270px]"
            />
            <EdImage
              src="/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg"
              alt="A learner presenting to classmates around the room"
              sizes="(min-width: 1024px) 42vw, 70vw"
              delay={240}
              className="aspect-square rounded-[32px] rounded-br-[110px] lg:aspect-auto lg:h-[270px]"
            />
          </div>
        </div>
      </section>

      <CtaBand
        lines={[
          "Come and",
          <>
            say <Scribble key="s">hello</Scribble>
          </>,
        ]}
        body="Our centre is at 215H Upper Thomson Road, and the nearest MRT is Upper Thomson. Message us first and we’ll find a good time for you to visit."
      />
    </>
  );
}

function RoundArrow() {
  return (
    <span
      aria-hidden
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-white group-hover:text-brand"
    >
      <ArrowRight className="size-5" />
    </span>
  );
}
