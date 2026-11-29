const RESUME_HREF = "/Ashish_Sharma_Resume.pdf";
const RESUME_FILENAME = "Ashish_Sharma_Resume.pdf";

type ResumeLinkProps = {
  className?: string;
};

export function ResumeLink({ className = "" }: ResumeLinkProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      <a
        href={RESUME_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View Ashish Sharma's resume (PDF, opens in a new tab)"
        className="inline-flex min-h-11 items-center justify-center border-2 border-ink bg-paper px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink shadow-[4px_4px_0_0_#111111] transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none"
      >
        VIEW RESUME ↗
      </a>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink">
          Opens in a new tab · PDF
        </span>
        <a
          href={RESUME_HREF}
          download={RESUME_FILENAME}
          className="border-b-2 border-ink font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink hover:border-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Download PDF
        </a>
      </div>
    </div>
  );
}
