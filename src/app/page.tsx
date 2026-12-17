import Link from "next/link";
import { Landscape } from "./components/Landscape";
import { QuoteOfTheDay } from "./components/QuoteOfTheDay";
import { Seal } from "./components/Seal";

const button =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function Home() {
  return (
    <>
      {/* Hero: the landscape sits under the header. On large screens the
          text floats over it; on smaller screens it follows below. */}
      <section className="relative isolate -mt-19">
        <div className="relative h-[36svh] min-h-60 max-h-[480px] sm:h-[44svh] sm:min-h-72 lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
          <Landscape className="absolute inset-0 size-full" />
          {/* A wash behind the text column (large screens), and a fade into the page. */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 hidden w-3/4 bg-linear-to-r from-background/90 via-background/60 to-transparent lg:block"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-background" />
        </div>

        <div className="relative mx-auto -mt-12 w-full max-w-6xl px-6 pb-10 lg:mt-0 lg:flex lg:min-h-[max(520px,66svh)] lg:items-center lg:pb-14 lg:pt-24">
          <div className="max-w-xl">
            <h1 className="font-display font-semibold tracking-tight">
              <span className="block text-3xl text-foreground/75 sm:text-4xl">Welcome to</span>
              <span className="mt-1 block text-6xl leading-none sm:text-7xl lg:text-8xl">shaolin.com</span>
            </h1>
            <p className="mt-6 text-base leading-7 text-foreground/80 sm:mt-7 sm:text-lg sm:leading-8">
              Shaolin means “young forest.” Tradition says that when Bodhidharma came to the temple there,
              the monks turned him away, so he sat facing the wall of a nearby cave until they let him in.
              The Chan he taught grew, over the centuries, into a blend of Buddhist and Taoist thought. This
              site is a quiet place for both – with one quote a day from the Chan masters and the Taoist
              sages.
            </p>
            <p className="mt-3 text-base leading-7 text-foreground/80 sm:mt-4 sm:text-lg sm:leading-8">
              This is just the beginning – more is on the way.
            </p>
          </div>
        </div>
      </section>

      {/* Quote of the day */}
      <section id="quote" aria-labelledby="quote-heading" className="mx-auto w-full max-w-4xl scroll-mt-6 px-6 pb-16">
        <QuoteOfTheDay />
      </section>

      {/* Watch this space */}
      <section aria-labelledby="watch-heading" className="mx-auto w-full max-w-4xl px-6 pb-24">
        <div className="rounded-[2rem] border border-dashed border-card-border px-6 py-14 text-center sm:px-12">
          <div className="relative mx-auto grid size-12 place-items-center" aria-hidden>
            <span className="ripple absolute inset-0 rounded-full border border-accent/40" />
            <span className="ripple ripple-delay absolute inset-0 rounded-full border border-accent/40" />
            <Seal className="relative size-11" />
          </div>
          <p className="mt-7 text-xs font-medium uppercase tracking-[0.3em] text-accent">More is coming</p>
          <h2 id="watch-heading" className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Watch this space
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-muted">
            shaolin.com is just getting started, and there is more on the way. Come back tomorrow for a new
            quote – and in the meantime, we’d love to hear from you.
          </p>
          <Link
            href="/contact"
            className={`${button} mt-8 text-foreground ring-1 ring-card-border hover:bg-foreground/[0.05]`}
          >
            Get in touch <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
