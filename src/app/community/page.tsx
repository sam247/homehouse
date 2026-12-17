import type { Metadata } from "next";
import Link from "next/link";
import { Band, PageHero, PageShell, Section } from "@/components/PageShell";
import { GardenOfTheHeart, WINTER_SOLSTICE } from "@/components/GardenOfTheHeart";
import { OnlineSufiSoundHealingCircles } from "@/components/OnlineSufiSoundHealingCircles";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { Button } from "@/components/ui/button";
import { getSiteUrl } from "@/lib/siteUrl";

const IMG = {
  hero: "/photos/hearth1.webp",
  solstice: WINTER_SOLSTICE.image,
};

export const metadata: Metadata = {
  title: {
    absolute: "Community Gatherings in Norfolk | Home House Homestead",
  },
  description:
    "Online Sufi Sound Healing Circles and The Garden of the Heart Winter Solstice gathering on 21 December 2026, plus community gatherings in Norfolk.",
  openGraph: {
    title: "Community Gatherings in Norfolk | Home House Homestead",
    description:
      "Online Sufi Sound Healing Circles and The Garden of the Heart Winter Solstice gathering on 21 December 2026 at Home House Homestead.",
    images: [IMG.solstice],
    url: "/community",
  },
  alternates: {
    canonical: "/community",
  },
};

export default function CommunityPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/community`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Community", item: pageUrl },
        ],
      },
      {
        "@type": "Event",
        "@id": `${pageUrl}#garden-of-the-heart`,
        name: WINTER_SOLSTICE.name,
        description: WINTER_SOLSTICE.description,
        startDate: WINTER_SOLSTICE.startDate,
        endDate: WINTER_SOLSTICE.endDate,
        doorTime: WINTER_SOLSTICE.doorTime,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        url: `${pageUrl}#garden-of-the-heart`,
        image: [`${siteUrl}${WINTER_SOLSTICE.image}`],
        location: {
          "@type": "Place",
          name: "Home House Homestead",
          address: {
            "@type": "PostalAddress",
            postalCode: "NR19 2QU",
            addressRegion: "Norfolk",
            addressCountry: "GB",
          },
        },
        organizer: {
          "@type": "Organization",
          name: "Home House Homestead",
          url: siteUrl,
        },
        maximumAttendeeCapacity: WINTER_SOLSTICE.capacity,
        offers: [
          {
            "@type": "Offer",
            name: "Evening gathering",
            description: "Winter Solstice Gathering, Sufi Sound Healing, sharing circle and homemade vegetarian supper.",
            price: String(WINTER_SOLSTICE.priceEvening),
            priceCurrency: "GBP",
            availability: "https://schema.org/InStock",
            url: WINTER_SOLSTICE.ticketsUrl,
          },
          {
            "@type": "Offer",
            name: "Evening gathering with overnight stay",
            description:
              "The full evening gathering, supper, overnight accommodation and homemade breakfast the following morning.",
            price: String(WINTER_SOLSTICE.priceOvernight),
            priceCurrency: "GBP",
            availability: "https://schema.org/InStock",
            url: WINTER_SOLSTICE.ticketsUrl,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <SeoJsonLd data={jsonLd} />
      <PageHero
        eyebrow="Community"
        title="The Home House Community Gatherings"
        intro="Simple gatherings to reconnect with nature, community and the heart. Sharing Food, Stories, Hearts and Souls."
        image={IMG.hero}
      />

      <Band className="border-t border-border">
        <Section>
          <div className="mx-auto max-w-5xl">
            <OnlineSufiSoundHealingCircles />
          </div>
        </Section>
      </Band>

      <Band variant="cream">
        <Section>
          <div className="mx-auto max-w-5xl">
            <GardenOfTheHeart />

            <div className="mt-20 border-t border-border pt-16 md:mt-24 md:pt-20">
              <div className="reveal max-w-2xl space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-accent">Throughout the year</p>
                <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  Regular community gatherings
                </h2>
                <p className="font-light leading-relaxed text-foreground/75">
                  Alongside seasonal events like The Garden of the Heart, Home House holds simple gatherings each week
                  and month.
                </p>
              </div>

              <div className="mt-12 max-w-4xl space-y-10 font-light leading-relaxed text-foreground/80">
                <div className="reveal border border-border p-8 space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl text-foreground">Monday Tea, Cake &amp; Chats</h3>
                    <p>Join Hawa Amanda every Monday afternoon at Home House for tea, homemade cake and good company.</p>
                  </div>

                  <div className="space-y-4">
                    <p>
                      A simple, welcoming space to slow down at the start of the week, meet new people, share
                      conversation and enjoy a little time in community.
                    </p>
                    <p>
                      In the busyness of life, these small moments of connection can be deeply nourishing - a chance to
                      pause, listen, laugh, and simply be together.
                    </p>
                    <p>Whether you come on your own or with a friend, you&apos;ll be warmly welcomed.</p>
                  </div>

                  <div className="space-y-1 text-foreground/80">
                    <p className="text-sm text-foreground/70">When</p>
                    <p>Every Monday</p>
                    <p>4.00pm - 5.30pm</p>
                    <p>At Home House</p>
                  </div>

                  <div className="space-y-4">
                    <p>Come as you are.</p>
                    <p>I&apos;ll be baking and putting the kettle on.</p>
                    <p>Please email or message to let Hawa know you are coming and to make sure she is there.</p>
                  </div>
                </div>

                <div className="reveal space-y-4">
                  <p>All gatherings are community-based and offered on a donation basis.</p>
                  <p>
                    Donations are never expected, but are gratefully received and contribute towards the ongoing
                    maintenance, development and vision of Home House Homestead.
                  </p>
                </div>

                <div className="reveal border border-border p-8 space-y-4">
                  <h3 className="font-serif text-3xl text-foreground">Fire Listening Circles</h3>
                  <p className="text-sm text-foreground/70">Fourth Saturday of each month</p>
                  <p className="text-sm text-foreground/70">Saturday 27th June · 6pm until late</p>
                  <p>Gather around the fire and offer one another the gift of deep listening.</p>
                  <p>
                    Share what needs to be spoken aloud and witnessed into the fire and the heart of the circle. Speak
                    from the heart, listen from the heart, and be held in community.
                  </p>
                  <p>Bring a dish to share.</p>
                  <p>Discounted overnight stays are available.</p>
                  <p>Please email or message to let Hawa know you are coming and to make sure she is there.</p>
                </div>

                <div className="reveal border border-border p-8 space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl text-foreground">Women&apos;s Gatherings</h3>
                    <p className="text-sm text-foreground/70">Last Sunday of each month · 11am – 4pm</p>
                  </div>

                  <div className="space-y-1 text-foreground/80">
                    <p className="text-sm text-foreground/70">Dates</p>
                    <p>Sunday 28th June — Home</p>
                    <p>Sunday 26th July — Love</p>
                    <p>No gathering in August</p>
                    <p>Sunday 27th September — Peace</p>
                    <p>Sunday 25th October — Seasons, cycles and rhythms</p>
                  </div>

                  <div className="space-y-4">
                    <p>Bring a dish to share.</p>
                    <p>A space for women to gather, connect and simply be.</p>
                    <p>
                      Each gathering will explore a different theme and include a guided meditation and gentle practices
                      to help us arrive, settle and open the space together.
                    </p>
                    <p>Please email or message to let Hawa know you are coming and to make sure she is there.</p>
                  </div>
                </div>

                <div className="reveal border border-border p-8 space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl text-foreground">Volunteering Days at Home House Homestead</h3>
                    <p>
                      For those who would like to spend time at Home House, contribute to the land and become part of the
                      growing community.
                    </p>
                  </div>

                  <div className="space-y-1 text-foreground/80">
                    <p className="text-sm text-foreground/70">Time</p>
                    <p>10am – 5pm</p>
                    <p>Lunch included (1pm – 2pm)</p>
                  </div>

                  <div className="space-y-1 text-foreground/80">
                    <p className="text-sm text-foreground/70">Dates</p>
                    <p>Wednesday 24th June</p>
                    <p>Wednesday 8th July</p>
                    <p>Wednesday 15th July</p>
                    <p>Wednesday 29th July</p>
                    <p>Wednesday 5th August</p>
                    <p>Wednesday 19th August</p>
                    <p>Wednesday 9th September</p>
                    <p>Wednesday 23rd September</p>
                    <p>Wednesday 7th October</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-foreground/70">Projects may include</p>
                    <ul className="list-disc pl-5 space-y-1 text-foreground/80">
                      <li>Gardening and growing food</li>
                      <li>Caring for the land</li>
                      <li>House and grounds maintenance</li>
                      <li>Seasonal homestead projects</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <p>Please contact Hawa Amanda to book your place.</p>
                    <p>Discounted overnight stays are available.</p>
                    <p>Please email or message to let Hawa know you are coming and to make sure she is there.</p>
                  </div>
                </div>

                <div className="reveal pt-2">
                  <Button asChild variant="outline" className="rounded-none border-foreground/30 bg-transparent">
                    <Link href="/contact">Contact to book</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </Band>
    </PageShell>
  );
}
