import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "sivminhkuoch@gmail.com";
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(gmailUrl, "_blank", "noreferrer");
    }
  };

  return (
    <section id="contact" className="border-t border-slate-800 pt-16 space-y-8">
      <div className="space-y-2">
        <p className="text-sm text-sky-400 font-mono">Contact</p>
        <h2 className="text-3xl font-semibold tracking-tight text-white">
          Let&apos;s work together.
        </h2>
        <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
          Currently open to Full-Stack, Backend, Web Developer, and QA roles in
          Phnom Penh or remote. Feel free to reach out for opportunities or a
          quick chat.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Left: Direct Contact Info */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Email
            </p>
            <div className="flex items-center justify-between gap-3">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-sky-400 hover:underline truncate"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-2.5 py-1 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition shrink-0 cursor-pointer"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Phone / Telegram
            </p>
            <a
              href="https://t.me/+855963068032"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-200 hover:text-white transition"
            >
              +855 96 306 8032
            </a>
          </div>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Location
            </p>
            <p className="text-sm text-slate-200">Phnom Penh, Cambodia</p>
          </div>
        </div>

        {/* Right: Quick Action Card */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available for full-time roles
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              The fastest way to reach me is via email or Telegram. I usually
              reply within the same day.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-medium rounded-lg text-sm transition"
            >
              Send Email
            </a>
            <a
              href="https://t.me/+855963068032"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-lg text-sm transition"
            >
              Telegram
            </a>
            <a
              href="https://github.com/Sivminhkuoch"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-lg text-sm transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}