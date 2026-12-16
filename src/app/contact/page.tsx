import type { Metadata } from "next";
import { Landscape } from "../components/Landscape";
import { ContactForm } from "./ContactForm";
import { isContactConfigured } from "./config";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Questions, ideas or a favorite passage to share? Send shaolin.com a note.",
};

export default function ContactPage() {
  return (
    <>
      {/* On wide screens the banner keeps a fixed shape, so the same slice of
          the landscape shows at any width and the sun stays clear of the nav. */}
      <div className="relative isolate -mt-19 h-72 sm:h-80 lg:aspect-[4/1] lg:h-auto lg:max-h-[600px]" aria-hidden>
        <Landscape foreground={false} className="absolute inset-0 size-full" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-background" />
      </div>

      <div className="relative mx-auto -mt-20 grid w-full max-w-6xl gap-12 px-6 pb-24 lg:-mt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="lg:pt-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">Get in touch</p>
          <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl">Contact us</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted">
            Questions, ideas, or a favorite passage you’d like to share? Send us a note and we’ll get back
            to you.
          </p>
          <figure className="mt-10 max-w-md border-l-2 border-accent/70 pl-5">
            <blockquote className="font-display text-2xl italic">“Have some tea.”</blockquote>
            <figcaption className="mt-2 text-sm text-muted">– Zhaozhou, to every visitor</figcaption>
          </figure>
        </div>

        <ContactForm enabled={isContactConfigured()} />
      </div>
    </>
  );
}
