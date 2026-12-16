import type { Metadata, Viewport } from "next";
import { cacheLife } from "next/cache";
import { Cormorant_Garamond, Geist } from "next/font/google";
import Link from "next/link";
import { NavLink } from "./components/NavLink";
import { Seal } from "./components/Seal";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const description =
  "A quiet corner of the web for Chan Buddhism and the Tao, with a new quote from the Chan masters and Taoist sages every day.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shaolin.com"),
  title: {
    default: "shaolin.com – Chan and the Tao",
    template: "%s · shaolin.com",
  },
  description,
  openGraph: {
    title: "shaolin.com",
    description,
    url: "https://shaolin.com",
    siteName: "shaolin.com",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2ede2" },
    { media: "(prefers-color-scheme: dark)", color: "#111215" },
  ],
};

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto flex h-19 w-full max-w-6xl items-center justify-between px-6">
      <Link
        href="/"
        className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        aria-label="shaolin.com home"
      >
        <Seal className="size-9" />
        <span className="font-display text-xl font-semibold tracking-wide">shaolin.com</span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 text-sm font-medium">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-10 text-sm text-muted">
      <div className="flex flex-col gap-4 border-t border-card-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; <CurrentYear /> shaolin.com
        </p>
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <Link href="/contact" className="hover:text-foreground">
            Contact us
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-sm text-accent-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {/* Clip decorative shapes that hang past the edge (no sideways scroll). */}
        <div className="flex flex-1 flex-col overflow-x-clip">
          <SiteHeader />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
