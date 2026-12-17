import Image from "next/image";
import { TrackedAnchor } from "@/components/TrackedAnchor";

export const WINTER_SOLSTICE = {
  name: "The Garden of the Heart – A Winter Solstice Gathering",
  description:
    "An intimate Winter Solstice gathering at Home House Homestead with a sharing circle, Sufi Sound Healing, prayer, remembrance and a wholesome homemade vegetarian supper.",
  startDate: "2026-12-21T18:00:00+00:00",
  endDate: "2026-12-21T22:00:00+00:00",
  doorTime: "2026-12-21T17:30:00+00:00",
  priceEvening: 25,
  priceOvernight: 75,
  capacity: 15,
  overnightPlaces: 4,
  email: "amandahummingbird@gmail.com",
  phone: "07760 885562",
  phoneHref: "tel:+447760885562",
  ticketsUrl: "https://buytickets.at/hawaamandahummingbird/2578823",
  image: "/garden-of-the-heart-flyer.webp",
} as const;

const divineNames = [
  { name: "Ya Nur", meaning: "The Divine Light" },
  { name: "Ya Latif", meaning: "The Infinitely Gentle and Subtle" },
  { name: "Ya Wakil", meaning: "The One in Whom we place our trust" },
  { name: "Ya Salam", meaning: "The Source of Peace" },
  { name: "Ya Wadud", meaning: "The Endlessly Loving" },
  { name: "Ya Shakur", meaning: "The Most Grateful" },
];

const buttonClasses =
  "flex h-12 w-full items-center justify-center rounded-none bg-foreground px-8 text-xs font-light uppercase tracking-[0.18em] text-background transition-colors hover:bg-accent hover:text-accent-foreground";

const textLinkClasses =
  "w-fit text-foreground underline decoration-accent/70 underline-offset-4 transition-colors hover:decoration-foreground";

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="font-serif text-3xl leading-tight text-foreground md:text-4xl">{children}</h3>;
}

function ProseSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`reveal space-y-5 text-foreground/80 font-light leading-relaxed ${className}`}>
      {children}
    </section>
  );
}

function Verse({ lines }: { lines: string[] }) {
  return (
    <ul className="space-y-2 font-serif text-xl italic leading-snug text-foreground/85 md:text-2xl">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

function BookingButton({ placement, inline = false }: { placement: string; inline?: boolean }) {
  return (
    <TrackedAnchor
      href={WINTER_SOLSTICE.ticketsUrl}
      target="_blank"
      rel="noreferrer"
      event="outbound_click"
      params={{ destination: "garden_of_the_heart_tickets", placement }}
      className={inline ? `${buttonClasses} sm:w-auto` : buttonClasses}
    >
      Book your tickets
    </TrackedAnchor>
  );
}

export function GardenOfTheHeart() {
  return (
    <article id="garden-of-the-heart" aria-labelledby="garden-of-the-heart-title" className="scroll-mt-28">
      <figure className="reveal">
        <div className="relative aspect-[1392/752] w-full overflow-hidden rounded-sm border border-border">
          <Image
            src={WINTER_SOLSTICE.image}
            alt="The Garden of the Heart: a woman in a white headscarf and red dress sits on a blanket in the garden at Home House Homestead, seen through open cottage doors"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/5 to-black/30 md:to-black/55"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/40 to-transparent md:hidden"
            aria-hidden="true"
          />

          {/* Compact caption on small screens */}
          <figcaption className="absolute inset-x-0 bottom-0 p-4 text-center text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)] md:hidden">
            <span className="block font-serif text-2xl leading-tight">The Garden of the Heart</span>
            <span className="mt-1 block font-serif text-sm">A Winter Solstice gathering at Home House Homestead</span>
          </figcaption>

          {/* Full flyer wording on larger screens, echoing the supplied flyer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden text-center text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)] md:block"
          >
            <p className="absolute left-[4%] top-[13%] w-[15%] font-serif text-base italic leading-[1.22] lg:text-xl xl:text-2xl">
              Open
              <br />
              the
              <br />
              door
              <br />
              of
              <br />
              your
              <br />
              heart
              <br />
              to
              <br />
              the
              <br />
              Beloved
            </p>
            <div className="absolute right-[4%] top-[7%] w-[56%]">
              <p className="font-serif text-3xl leading-[1.08] lg:text-4xl xl:text-5xl">The Garden of the Heart</p>
              <p className="mt-2 font-serif text-base font-medium lg:text-xl xl:text-2xl">A Winter Solstice gathering</p>
              <p className="mt-1 font-serif text-sm italic lg:text-base">at</p>
              <p className="font-serif text-base font-medium lg:text-xl xl:text-2xl">Home House Homestead</p>
            </div>
            <div className="absolute bottom-[7%] right-[8%] w-[44%] font-serif text-xs leading-relaxed lg:text-base xl:text-lg">
              <p>Cozy living room with open fire</p>
              <p>Sufi Sound Healing</p>
              <p>Sharing circle</p>
              <p>Homemade wholesome supper</p>
            </div>
          </div>
        </div>
      </figure>

      <header className="reveal mt-10 md:mt-12">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">Upcoming gathering · Winter Solstice</p>
        <h2 id="garden-of-the-heart-title" className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
          The Garden of the Heart
        </h2>
        <p className="mt-3 font-serif text-2xl italic text-foreground/90 md:text-3xl">A Winter Solstice Gathering</p>
        <p className="mt-5 text-sm uppercase tracking-[0.16em] text-foreground/70">
          Sufi Sound Healing <span aria-hidden="true">•</span> Sacred Sharing <span aria-hidden="true">•</span> Prayer{" "}
          <span aria-hidden="true">•</span> Remembrance <span aria-hidden="true">•</span> Nourishment
        </p>
        <p className="mt-4 font-light text-foreground/80">
          Monday 21 December 2026 · Arrive from 5.30pm to begin at 6pm til 10pm · Home House Homestead, Norfolk
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <aside className="order-first self-start border border-border bg-background p-7 md:p-8 lg:sticky lg:top-28 lg:order-none lg:col-start-2 lg:row-start-1 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Details &amp; booking</p>
          <h3 className="mt-3 font-serif text-3xl leading-tight">Reserve your place</h3>

          <dl className="mt-6 space-y-4 text-sm font-light text-foreground/80">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-accent">Date</dt>
              <dd className="mt-1">Monday 21 December 2026</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-accent">Time</dt>
              <dd className="mt-1">Arrive from 5.30pm · 6pm – 10pm</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-accent">Where</dt>
              <dd className="mt-1">Home House Homestead, Norfolk</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-accent">Guests</dt>
              <dd className="mt-1">
                Limited to {WINTER_SOLSTICE.capacity} guests · {WINTER_SOLSTICE.overnightPlaces} overnight places
              </dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-3">
            <div className="border border-border p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-serif text-xl">Evening gathering</p>
                <p className="text-foreground">£{WINTER_SOLSTICE.priceEvening}</p>
              </div>
              <p className="mt-1 text-sm font-light text-foreground/70">
                Sufi Sound Healing, sharing circle and homemade vegetarian supper.
              </p>
            </div>
            <div className="border border-border p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-serif text-xl">With overnight stay</p>
                <p className="text-foreground">£{WINTER_SOLSTICE.priceOvernight}</p>
              </div>
              <p className="mt-1 text-sm font-light text-foreground/70">
                Full evening, supper, overnight accommodation and homemade breakfast.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <BookingButton placement="community_sidebar" />
          </div>
          <p className="mt-3 text-sm font-light text-foreground/65">Advance booking and payment are essential.</p>

          <div className="mt-6 border-t border-border pt-5 text-sm font-light text-foreground/80">
            <p>Overnight stays and dietary requirements:</p>
            <p className="mt-2">
              <TrackedAnchor
                href={`mailto:${WINTER_SOLSTICE.email}`}
                event="email_click"
                params={{ placement: "community_solstice_sidebar" }}
                className={`${textLinkClasses} underline-offset-2`}
              >
                {WINTER_SOLSTICE.email}
              </TrackedAnchor>
            </p>
            <p>
              <a href={WINTER_SOLSTICE.phoneHref} className={`${textLinkClasses} underline-offset-2`}>
                {WINTER_SOLSTICE.phone}
              </a>
            </p>
          </div>
        </aside>

        <div className="space-y-12 lg:col-start-1 lg:row-start-1">
          <ProseSection>
            <p className="font-serif text-2xl italic leading-relaxed text-foreground/90 md:text-3xl">
              You are warmly invited to join me at Home House Homestead for an intimate Winter Solstice gathering in
              the Garden of the Heart.
            </p>
            <p>
              On this longest night of the year, as the natural world draws inward into the stillness of winter, we too
              are invited to slow down, turn towards our hearts and enter into sacred remembrance.
            </p>
            <p className="pt-2 font-serif text-2xl text-foreground md:text-3xl">There is a wisdom in the darkness.</p>
            <Verse
              lines={[
                "A time for resting.",
                "A time for listening.",
                "A time for surrendering.",
                "A time for tending to the unseen places within us.",
              ]}
            />
            <p>
              Rather than reaching towards the light or trying to move beyond the darkness, perhaps we can discover the
              Divine Light that is already present within the very heart of it.
            </p>
            <p>
              Together, we will gather in the warmth of Home House, by candlelight and the fire, to share our hearts,
              receive and express sacred sound, enter into prayer and remembrance, and nourish ourselves with a
              wholesome homemade supper.
            </p>
          </ProseSection>

          <ProseSection>
            <Heading>The Sharing Circle</Heading>
            <p>
              There will be space to arrive as you are and share whatever is alive within your heart at this turning
              point of the year.
            </p>
            <Verse
              lines={[
                "What has this year revealed to you?",
                "What are you being invited to surrender?",
                "What blessings have you received?",
                "What is quietly longing to be born within you?",
              ]}
            />
            <p>
              There is no requirement to speak or share. You are equally welcome to rest in the presence of others and
              simply listen.
            </p>
          </ProseSection>

          <ProseSection>
            <Heading>Sufi Sound Healing</Heading>
            <p>
              Through sacred voice, music, Divine Names, prayer, dhikr, breath and silence, we will turn towards Allah,
              God, the Divine Source of Love, Light, Mercy, Healing and all Creation.
            </p>
            <p>
              We will explore receiving and expressing sacred sound allowing our voices to become pathways for prayer,
              remembrance, expression and surrender.
            </p>
            <p>You are invited to bring whatever is present within you into the space, as you are.</p>
            <Verse
              lines={[
                "The grief.",
                "The joy.",
                "The uncertainty.",
                "The gratitude.",
                "The longing.",
                "The places within us that perhaps do not yet have words.",
              ]}
            />
            <p>Whatever is real and present for you in your humanness is welcome.</p>
            <p>
              There will be opportunities to sing, hum, tone, sound a divine name with me or simply bathe in the sacred
              sounds and prayers offered into the group heart.
            </p>
            <p>Throughout our gathering, we will open our hearts to the light and qualities of the Divine Names, including:</p>
            <ul className="grid gap-2 border-l-2 border-accent/60 pl-5 font-serif text-xl leading-snug text-foreground md:text-2xl">
              {divineNames.map((item) => (
                <li key={item.name}>
                  <span aria-hidden="true">✨ </span>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-foreground/75"> – {item.meaning}</span>
                </li>
              ))}
            </ul>
            <p>
              Allowing ourselves to rest within the mystery, remembering the Divine Light that is eternally present,
              knowingly and unknowingly, even in the deepest darkness.
            </p>
            <p>
              There is nothing to perform, nothing to achieve, nothing to fix, nothing to change and nothing you need to
              become.
            </p>
            <p className="font-serif text-xl italic text-foreground/90 md:text-2xl">
              Simply an invitation to bring all of yourself into remembrance.
            </p>
          </ProseSection>

          <ProseSection>
            <Heading>Nourishment &amp; Community</Heading>
            <p>
              Following our sharing circle and Sufi Sound Healing, we will gather together to enjoy a lovingly prepared,
              wholesome vegetarian supper of homemade seasonal soup, freshly baked sourdough bread, humous and cheese.
            </p>
            <p>You are welcome to bring something to share if your heart feels drawn.</p>
            <p>
              An opportunity to share in the simple blessings of good food, warmth, companionship, conversation and
              community at Home House on this beautiful Winter Solstice evening.
            </p>
            <p>
              There is something deeply nourishing about gathering together in the midst of winter, sharing food,
              prayer, music, silence and the presence of one another.
            </p>
            <p>
              My intention for the Garden of the Heart is to cultivate a community where we can come together in
              simplicity, authenticity, sacred companionship and love.
            </p>
            <p>
              A place where we can rest, receive, express, laugh, connect and remember the beauty of being human
              together.
            </p>
          </ProseSection>

          <ProseSection>
            <Heading>Stay a Little Longer – An Overnight Winter Sanctuary</Heading>
            <p>
              For those travelling from further afield, or simply longing for a little more time to rest and enjoy the
              peace of Home House, I am offering a limited number of overnight stays.
            </p>
            <p>
              Rather than travelling home on the longest night of the year, you are welcome to settle into the warmth and
              tranquillity of Home House, enjoy a restful night’s sleep and wake to a wholesome homemade breakfast in the
              peaceful Norfolk countryside.
            </p>
            <p>
              An opportunity to give yourself a little more time and space before returning to the busyness of the
              festive season.
            </p>
            <p>
              There are {WINTER_SOLSTICE.overnightPlaces} spaces to stay in a twin or double room with shared bathroom.
            </p>
          </ProseSection>

          <ProseSection>
            <Heading>Who Is Welcome?</Heading>
            <p>
              There is no need to have any previous experience of Sufism, Sufi Healing, meditation or singing.
            </p>
            <p>
              Whether you are Muslim, come from another spiritual tradition, or simply feel drawn to sacred sound,
              prayer, stillness and connection with the Divine, you are warmly welcome.
            </p>
            <p>You do not need to arrive knowing exactly what you need.</p>
            <p className="font-serif text-xl italic text-foreground/90 md:text-2xl">
              Sometimes it is enough simply to come, breathe, sound and be.
            </p>
          </ProseSection>

          <ProseSection>
            <Heading>When &amp; Where</Heading>
            <div className="border border-border p-6 md:p-8">
              <p className="font-serif text-2xl text-foreground">Monday 21 December 2026</p>
              <p className="mt-2">Arrival from 5.30pm to begin together at 6pm – 10pm</p>
              <p className="mt-2">
                Home House Homestead – a peaceful spiritual sanctuary nestled in the Norfolk countryside.
              </p>
            </div>
          </ProseSection>

          <ProseSection>
            <Heading>Contribution &amp; Booking</Heading>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-border p-6">
                <p className="font-serif text-3xl text-foreground">
                  £{WINTER_SOLSTICE.priceEvening}{" "}
                  <span className="font-sans text-sm font-light text-foreground/70">per person</span>
                </p>
                <p className="mt-2 text-sm">
                  Winter Solstice Gathering, Sufi Sound Healing, sharing circle and homemade vegetarian supper.
                </p>
              </div>
              <div className="border border-border p-6">
                <p className="font-serif text-3xl text-foreground">
                  £{WINTER_SOLSTICE.priceOvernight}{" "}
                  <span className="font-sans text-sm font-light text-foreground/70">per person</span>
                </p>
                <p className="mt-2 text-sm">
                  The full evening gathering, supper, overnight accommodation and homemade breakfast the following
                  morning.
                </p>
              </div>
            </div>
            <p>
              The gathering is limited to just {WINTER_SOLSTICE.capacity} guests, with {WINTER_SOLSTICE.overnightPlaces}{" "}
              overnight places available.
            </p>
            <p>
              I have intentionally kept the contribution affordable so that as many people as possible can access these
              gatherings and we can begin to cultivate a heart-centred community here at Home House.
            </p>
            <p className="font-normal text-foreground">Advance booking and payment are essential.</p>
            <p>
              Please contact me directly to enquire about overnight accommodation or let me know of any dietary
              requirements.
            </p>
            <p className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <TrackedAnchor
                href={`mailto:${WINTER_SOLSTICE.email}`}
                event="email_click"
                params={{ placement: "community_solstice_article" }}
                className={textLinkClasses}
              >
                {WINTER_SOLSTICE.email}
              </TrackedAnchor>
              <span className="hidden text-foreground/50 sm:inline" aria-hidden="true">
                ·
              </span>
              <a href={WINTER_SOLSTICE.phoneHref} className={textLinkClasses}>
                {WINTER_SOLSTICE.phone}
              </a>
            </p>
            <p>
              If you are travelling from further afield, you may also wish to arrange a car share with another
              participant.
            </p>
            <div className="pt-2">
              <BookingButton placement="community_contribution" inline />
            </div>
          </ProseSection>

          <ProseSection className="border-t border-border pt-10">
            <p className="font-serif text-3xl leading-tight text-foreground md:text-4xl">Come as you are.</p>
            <Verse
              lines={[
                "Bring your heart.",
                "Bring your prayers.",
                "Bring your gratitude.",
                "Bring your grief.",
                "Bring your longing.",
                "Bring your voice.",
              ]}
            />
            <p className="font-serif text-2xl italic text-foreground/90 md:text-3xl">Or simply come and receive.</p>
            <p>
              May we remember together that even in the longest night, the Divine Light has never ceased to shine.
            </p>
            <p className="font-serif text-2xl text-foreground md:text-3xl">All of you is welcome.</p>
            <div className="pt-2">
              <p>With love and blessings,</p>
              <p className="mt-1 font-serif text-3xl text-foreground">Hawa</p>
            </div>
            <div className="pt-4">
              <p className="mb-4 text-foreground/80">Book your tickets here:</p>
              <BookingButton placement="community_closing" inline />
            </div>
          </ProseSection>
        </div>
      </div>
    </article>
  );
}
