export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "About", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <footer className="mt-auto bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <h2 className="heading-track text-xl text-white">
              Cine<span className="text-brand">Track</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">Your ultimate movie companion.</p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm" aria-label="Footer">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {year} CineTrack. All rights reserved.
        </div>
      </div>
    </footer>
  );
}