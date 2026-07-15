import { GitFork, BriefcaseBusiness, Mail, MessageCircle } from 'lucide-react';

const links = [
  { label: 'LinkedIn', href: '#', icon: BriefcaseBusiness, placeholder: true },
  { label: 'GitHub', href: '#', icon: GitFork, placeholder: true },
  { label: 'Email', href: 'mailto:atifjhangir238@gmail.com', icon: Mail },
  { label: 'WhatsApp', href: 'https://wa.me/923170380674', icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050A12] py-8">
      <div className="section-shell flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-slate-300">
            Atif Jahangir — Building scalable solutions with Data, AI &amp; Modern Applications.
          </p>
          <p className="mt-2 text-xs text-slate-600">© 2026 Atif Jahangir. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-2">
          {links.map(({ label, href, icon: Icon, placeholder }) => (
            <a
              key={label}
              href={href}
              target={placeholder ? undefined : '_blank'}
              rel={placeholder ? undefined : 'noreferrer'}
              onClick={placeholder ? (event) => event.preventDefault() : undefined}
              title={placeholder ? `${label} link — replace with your profile URL` : label}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F]/80 bg-[#0B1220] text-slate-500 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:text-cyan-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
