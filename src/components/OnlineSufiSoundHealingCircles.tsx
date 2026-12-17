import Image from "next/image";
import { TrackedAnchor } from "@/components/TrackedAnchor";

export const ONLINE_CIRCLES = {
  name: "Online Sufi Sound Healing Circles",
  image: "/online-sufi-sound-healing-circles.webp",
  ticketsUrl: "https://buytickets.at/hawaamandahummingbird/2469070",
} as const;

export function OnlineSufiSoundHealingCircles() {
  return (
    <article id="online-circles" aria-labelledby="online-circles-title" className="scroll-mt-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <figure className="reveal overflow-hidden rounded-sm border border-border lg:sticky lg:top-28">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={ONLINE_CIRCLES.image}
              alt="Online Sufi Sound Healing Circles: a woman in a white headscarf and red skirt sits on a blanket in the garden, seen through a glass door, with a black and white cat on the doorstep"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 440px, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/40"
              aria-hidden="true"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 text-center text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]"
            >
              <p className="absolute right-[4%] top-[3%] w-[61%] font-serif text-2xl leading-[1.08] sm:text-3xl lg:text-[1.7rem] xl:text-3xl">
                Online Sufi Sound Healing Circles
              </p>
              <p className="absolute right-[5%] top-[69%] w-[58%] font-sans text-[11px] font-medium leading-relaxed sm:text-xs xl:text-sm">
                Prayer <span aria-hidden="true">•</span> Remembrance
                <br />
                Healing <span aria-hidden="true">•</span> Guidance
              </p>
            </div>
          </div>
        </figure>

        <div className="space-y-5 font-light leading-relaxed text-foreground/80">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Online gatherings</p>
          <h2 id="online-circles-title" className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
            {ONLINE_CIRCLES.name}
          </h2>
          <p className="text-sm uppercase tracking-[0.15em] text-foreground/60">
            Prayer <span aria-hidden="true">•</span> Remembrance <span aria-hidden="true">•</span> Healing{" "}
            <span aria-hidden="true">•</span> Guidance
          </p>
          <p>
            Join me online for a one-hour Sufi Sound Healing Circle — a sacred space to bring whatever is present in
            your heart into prayer, remembrance and healing.
          </p>
          <p>
            You may come with a prayer, question, difficulty, transition or situation for which you are seeking healing
            or guidance, or simply come to sit within the holy transmissions to taste, drink, receive and be held.
          </p>
          <p>
            I open the space through guided meditation, sacred prayer and remembrance, and offer Sufi Healing into the
            group heart through sacred voice and song, Divine Names, Qur’anic prayer, duʿā, dhikr, silence, deep
            listening and whatever I am guided to bring.
          </p>
          <p>
            There is no need to be Muslim or to have any previous experience of Sufism or Sufi Healing. You are welcome
            whether you call the Divine Allah, God, the Beloved, or by another name that is meaningful within your own
            life.
          </p>

          <h3 className="pt-4 font-serif text-3xl leading-tight text-foreground">What can I bring?</h3>
          <p>
            You may come with anything that is asking to be held in prayer: grief or loss, change or transition,
            relationships, uncertainty, emotional heaviness, questions of the heart, healing for yourself or someone
            you love, a decision you are facing, or simply a longing for greater intimacy with Allah, God, the Divine —
            or whatever name you use in your own life.
          </p>
          <p>
            There is never any requirement to speak or share personally. You are equally welcome to simply listen and
            receive.
          </p>

          <h3 className="pt-4 font-serif text-3xl leading-tight text-foreground">Pay From the Heart</h3>
          <p>I want these circles to remain accessible regardless of financial circumstances.</p>
          <p>You are invited to choose the contribution that feels right for you:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>£0 — Come as my guest</li>
            <li>£5 — Pay From the Heart</li>
            <li>£10 — Support the Circle</li>
            <li>Or choose your own contribution</li>
          </ul>

          <h3 className="pt-4 font-serif text-3xl leading-tight text-foreground">Come as you are</h3>
          <p>
            Bring your heart.
            <br />
            Bring your prayers.
            <br />
            Bring your difficulties.
            <br />
            Or simply come and receive.
          </p>
          <p>
            They will usually be held on Wednesdays wherever possible. Each upcoming date and time will be shown clearly
            when you register.
          </p>
          <p className="pt-2">View upcoming circles, register and book your place:</p>
          <TrackedAnchor
            href={ONLINE_CIRCLES.ticketsUrl}
            target="_blank"
            rel="noreferrer"
            event="outbound_click"
            params={{ destination: "online_sufi_sound_healing_circles", placement: "community_online_circles" }}
            className="inline-flex h-12 w-full items-center justify-center rounded-none bg-foreground px-8 text-xs font-light uppercase tracking-[0.18em] text-background transition-colors hover:bg-accent hover:text-accent-foreground sm:w-auto"
          >
            Register and book your place
          </TrackedAnchor>
        </div>
      </div>
    </article>
  );
}
