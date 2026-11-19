export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
        Shaolin
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Something new is coming soon.
      </p>
      <footer className="mt-24 text-sm text-zinc-500">
        &copy; {new Date().getFullYear()} shaolin.com
      </footer>
    </main>
  );
}
