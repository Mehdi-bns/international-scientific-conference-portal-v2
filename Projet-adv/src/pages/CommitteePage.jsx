import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";

const mockData = {
  organizingLead: {
    name: "Prof. Habiba Zerkaoui Drias",
    title: "General Chair",
    role: "University of Science and Technology Houari Boumediene",
    bio: "Guiding the 2026 scientific program with a focus on Algerian research capacity, responsible artificial intelligence, and collaboration between universities and applied research centres.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  },
  programChair: {
    name: "Dr. Abdelkader Braouna",
    title: "Program Chair",
    role: "University of Souk Ahras",
  },
  supportingChairs: [
    { title: "Energy Track Chair", name: "Dr. Mohamed El Amine Slimani", role: "USTHB / Renewable Energy Development Centre" },
    { title: "Local Arrangement", name: "Dr. Samira Haddad", role: "Algiers Conference Coordination Office" },
    { title: "Publication Chair", name: "Dr. Mourad Belkacem", role: "Scientific Proceedings Committee" },
    { title: "Publicity Chair", name: "Dr. Lina Saadi", role: "University Research Communication Unit" },
  ],
  scientific: [
    {
      name: "Dr. Djamel Bektache",
      role: "Scientific Committee",
      institution: "University of Souk Ahras",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Abdelkader Braouna",
      role: "AI Review Lead",
      institution: "University of Souk Ahras",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Mohamed El Amine Slimani",
      role: "Energy Review Lead",
      institution: "USTHB / CDER",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Prof. Nadia Ait Amar",
      role: "Data Science Reviewer",
      institution: "University of Oran 1 Ahmed Ben Bella",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Karim Bouzid",
      role: "Cybersecurity Reviewer",
      institution: "Sidi Abdallah Cybersecurity Hub",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Salima Merabet",
      role: "Sustainable Systems Reviewer",
      institution: "University of Constantine 1",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    },
  ],
};

function SectionRule() {
  return <div className="h-px flex-1 bg-[#d8dde5]" />;
}

export default function CommitteePage() {
  return (
    <div className="min-h-screen bg-[#f7f7f8] text-[#111827]">
      <PublicHeader ctaLabel="Register" ctaTo="/register" />

      <main className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
        <section className="border-b border-[#dde2e8] pb-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <p className="font-label text-[13px] font-semibold uppercase tracking-[0.24em] text-[#7d94bd]">
                Organization & Excellence
              </p>
              <div className="mt-4 flex items-center gap-6">
                <h1 className="font-headline text-[54px] font-extrabold tracking-[-0.05em] text-primary lg:text-[66px]">
                  Conference Committees
                </h1>
                <div className="hidden lg:block">
                  <div className="h-px w-24 bg-[#d8dde5]" />
                </div>
              </div>
            </div>
            <p className="max-w-sm justify-self-end text-[17px] leading-9 text-[#4b5563]">
              Algerian academics and research leaders ensuring scientific integrity, strong peer review, and a well-run 2026 conference in Algiers.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="mb-10 flex items-center gap-6">
            <h2 className="font-headline text-[28px] font-bold tracking-[-0.03em] text-[#111827]">Organizing Committee</h2>
            <SectionRule />
          </div>

          <div className="grid gap-5 lg:grid-cols-[2.1fr_1fr]">
            <article className="rounded-[22px] bg-white px-7 py-9 shadow-[0_10px_32px_rgba(15,39,68,0.05)]">
              <div className="grid items-center gap-6 md:grid-cols-[136px_1fr]">
                <img
                  src={mockData.organizingLead.image}
                  alt={mockData.organizingLead.name}
                  className="h-[136px] w-[136px] rounded-full object-cover grayscale"
                />
                <div>
                  <span className="inline-flex rounded-full bg-primary px-4 py-1.5 font-label text-[12px] font-bold text-[#ffd48c] shadow-sm">
                    {mockData.organizingLead.title}
                  </span>
                  <h3 className="mt-4 font-headline text-[28px] font-extrabold tracking-[-0.03em] text-[#121826]">
                    {mockData.organizingLead.name}
                  </h3>
                  <p className="mt-2 text-[16px] font-medium text-secondary">{mockData.organizingLead.role}</p>
                  <p className="mt-5 max-w-[520px] text-[16px] leading-9 text-[#4b5563]">{mockData.organizingLead.bio}</p>
                </div>
              </div>
            </article>

            <article className="flex min-h-[220px] flex-col justify-center rounded-[22px] bg-white px-7 py-9 shadow-[0_10px_32px_rgba(15,39,68,0.05)]">
              <span className="inline-flex w-fit rounded-full bg-[#e0f4f4] px-4 py-1.5 font-label text-[12px] font-bold text-secondary">
                {mockData.programChair.title}
              </span>
              <h3 className="mt-7 font-headline text-[28px] font-extrabold tracking-[-0.03em] text-[#121826]">
                {mockData.programChair.name}
              </h3>
              <p className="mt-2 text-[16px] font-medium text-secondary">{mockData.programChair.role}</p>
            </article>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {mockData.supportingChairs.map((member) => (
              <article
                key={member.name}
                className="rounded-[18px] bg-[#f3f4f6] px-5 py-5 shadow-[inset_0_0_0_1px_rgba(15,39,68,0.03)]"
              >
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a919f]">{member.title}</p>
                <h3 className="mt-3 font-headline text-[18px] font-extrabold tracking-[-0.02em] text-[#111827]">{member.name}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[#4b5563]">{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#dde2e8] py-12">
          <div className="mb-10 flex items-center gap-6">
            <h2 className="font-headline text-[28px] font-bold tracking-[-0.03em] text-[#111827]">Scientific Committee</h2>
            <SectionRule />
          </div>

          <div className="grid gap-y-10 md:grid-cols-2 md:gap-x-10 xl:grid-cols-3 xl:gap-x-16">
            {mockData.scientific.map((member) => (
              <article key={member.name} className="flex items-center gap-5">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-[92px] w-[92px] rounded-[10px] object-cover grayscale"
                />
                <div>
                  <h3 className="font-headline text-[18px] font-extrabold tracking-[-0.02em] text-[#111827]">{member.name}</h3>
                  <p className="mt-1 text-[14px] font-semibold text-secondary">{member.role}</p>
                  <p className="mt-3 text-[16px] leading-7 text-[#4b5563]">{member.institution}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
