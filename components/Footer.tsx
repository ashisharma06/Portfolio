import { profile } from "@/content/data";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink pt-10 pb-6">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.12em] text-ink sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © 2026 {profile.name} · Set in Fraunces &amp; JetBrains Mono · Printed
          on Vercel
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 self-start">
          <a
            href="/Ashish_Sharma_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Ashish Sharma's resume (PDF, opens in a new tab)"
            className="border-b-2 border-ink hover:border-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Resume ↗
          </a>
          <a
            href="#top"
            className="border-b-2 border-ink hover:border-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
