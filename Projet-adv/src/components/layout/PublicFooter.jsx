export default function PublicFooter() {
  return (
    <footer className="bg-primary py-12 text-white">
      <div className="content-wrap grid gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <div className="font-headline text-lg font-extrabold">ISCP 2026</div>
          <p className="max-w-xs text-sm text-white/70">
            International Scientific Conference Portal for Algerian research collaboration, technology transfer, and academic discovery.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Home</li>
            <li>Speakers</li>
            <li>Agenda</li>
            <li>Committee</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            Resources
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Quick Links</li>
            <li>Privacy Policy</li>
            <li>Contact Us</li>
            <li>Sponsorship</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            Contact
          </h3>
          <p className="text-sm text-white/80">contact@iscp2026.dz</p>
          <p className="text-sm text-white/80">+213 555 010 203</p>
          <p className="text-xs text-white/50">(c) 2026 International Scientific Conference Portal</p>
        </div>
      </div>
    </footer>
  );
}
