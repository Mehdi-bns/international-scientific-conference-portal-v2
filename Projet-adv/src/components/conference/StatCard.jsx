export default function StatCard({ label, value, accent, detail }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-panel">
      <p className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-headline text-3xl font-extrabold text-primary">{value}</p>
        {accent ? <p className="text-xs font-semibold text-secondary">{accent}</p> : null}
      </div>
      {detail ? <p className="mt-2 text-sm text-soft">{detail}</p> : null}
    </div>
  );
}
