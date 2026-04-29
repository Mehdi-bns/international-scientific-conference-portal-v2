import { ArrowRight, BookOpenText, Database, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import SpeakerCard from "../components/conference/SpeakerCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const mockData = {
  stats: [
    { label: "Days to Event", value: "124" },
    { label: "Speakers", value: "450+" },
    { label: "Countries", value: "82" },
    { label: "Submissions", value: "1.2k" },
  ],
  themes: [
    {
      title: "AI Ethics",
      text: "Navigating the moral landscape of generative intelligence and automated decision systems.",
      icon: ShieldCheck,
      tone: "bg-[#cff7f2] text-[#0c6d6b]",
    },
    {
      title: "Renewable Energy",
      text: "Next-generation energy solutions and smart grid integration for global carbon neutrality.",
      icon: Leaf,
      tone: "bg-[#dde7ff] text-[#324866]",
    },
    {
      title: "Data Science",
      text: "Advanced analytics and causal inference in high-dimensional biological datasets.",
      icon: Database,
      tone: "bg-[#ffe3b8] text-[#805200]",
    },
    {
      title: "Cybersecurity",
      text: "Quantum-resistant cryptography and behavioral biometrics in decentralized networks.",
      icon: BookOpenText,
      tone: "bg-[#ffe0dc] text-[#9f3d32]",
    },
  ],
  speakers: [
    {
      id: "elena-vos",
      name: "Dr. Elena Vos",
      role: "Oxford University",
      track: "Keynote",
      country: "Speaker",
      tone: "teal",
      tags: ["Keynote: The Future of Quantum Biological Computing"],
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "julian-grant",
      name: "Prof. Julian Grant",
      role: "ETH Zurich",
      track: "Panel",
      country: "Speaker",
      tone: "gold",
      tags: ["Keynote: Decarbonizing Global Industry Frameworks"],
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "sarah-chen",
      name: "Dr. Sarah Chen",
      role: "MIT Media Lab",
      track: "Workshop",
      country: "Speaker",
      tone: "navy",
      tags: ["Keynote: Ethics of Neural-Linked Collaborative Systems"],
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80",
    },
  ],
  sessions: [
    {
      id: "clinical-ai",
      title: "The Future of AI in Clinical Decision Support",
      description: "A focused discussion on predictive systems, trust, and regulatory alignment in medicine.",
      type: "Keynote",
      category: "Digital Health",
      time: "Oct 12, 09:00 AM",
      location: "Main Auditorium",
      speaker: "Dr. Noor Al-Jabri",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "genomics",
      title: "Implementing Genomic Data in Pharmacy Practice",
      description: "Practical workflows for translating genomic evidence into safer, more personalized care.",
      type: "Workshop",
      category: "Pharmacogenomics",
      time: "Oct 12, 11:30 AM",
      location: "Room SC-19",
      speaker: "Prof. Sofia Chen",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "ethics",
      title: "Navigating Ethical Dilemmas in Rare Disease Treatments",
      description: "A panel on equitable access, clinical urgency, and long-term patient outcomes.",
      type: "Panel",
      category: "Ethics",
      time: "Oct 12, 02:00 PM",
      location: "Symposium Hall C",
      speaker: "Dr. Elena Vance",
      image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
    },
  ],
};

export default function HomePage() {
  return (
    <div className="page-shell bg-[#fbfbfc]">
      <PublicHeader />
      <main>
        <section className="overflow-hidden bg-white">
          <div className="content-wrap grid gap-12 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16">
            <div className="space-y-8">
              <div className="max-w-xl space-y-5">
                <span className="inline-flex rounded-full border border-[#d8deea] bg-[#f7f9ff] px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#566b8d]">
                  Oct 15-18, 2024, Zurich, Switzerland
                </span>
                <h1 className="font-headline text-[68px] font-extrabold leading-[0.95] tracking-[-0.05em] text-primary">
                  International <span className="text-[#7b8fb2]">Scientific</span> Conference 2024
                </h1>
                <p className="max-w-lg text-[18px] leading-8 text-[#6c7381]">
                  Advancing global research through collaborative innovation. Join the world's leading minds in an interdisciplinary journey toward sustainable futures.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/register">
                  <Button className="rounded-xl px-6">Register Now</Button>
                </Link>
                <Link to="/submit-paper">
                  <Button variant="ghost" className="rounded-xl px-2 text-[#404854]">
                    Submit Paper
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[24px] border border-[#2e5f94] bg-[#4f93d1] p-1 shadow-[0_24px_50px_rgba(0,18,41,0.14)]">
                <img
                  src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80"
                  alt="Conference venue"
                  className="h-[420px] w-full rounded-[20px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 left-[-16px] w-[240px] rounded-[18px] border border-[#e4e5e8] bg-white px-5 py-4 shadow-[0_18px_34px_rgba(0,18,41,0.12)]">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-[#ffc85d] p-2 text-primary">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-[#7c8594]">Key Focus</p>
                    <p className="mt-1 text-sm leading-6 text-[#303947]">Sustainability in AI & Global Interdisciplinary Frameworks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary">
            <div className="content-wrap grid gap-px text-white sm:grid-cols-2 lg:grid-cols-4">
              {mockData.stats.map((item) => (
                <div key={item.label} className="flex flex-col items-center justify-center border-r border-white/10 px-6 py-8 text-center last:border-r-0">
                  <p className="font-headline text-5xl font-extrabold text-[#ffc85d]">{item.value}</p>
                  <p className="mt-2 font-label text-[11px] uppercase tracking-[0.22em] text-white/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f4f5] py-16">
          <div className="content-wrap">
            <h2 className="font-headline text-[52px] font-extrabold tracking-[-0.04em] text-[#0b1320]">Core Research Themes</h2>
            <p className="mt-2 max-w-xl text-[17px] leading-8 text-[#6c7381]">
              Exploring the frontiers of science through four primary pillars of innovation for 2024.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {mockData.themes.map((theme) => {
                const Icon = theme.icon;

                return (
                  <Card key={theme.title} className="rounded-[22px] border-0 p-6 shadow-none">
                    <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-2xl ${theme.tone}`}>
                      <Icon size={18} />
                    </div>
                    <h3 className="font-headline text-[24px] font-bold">{theme.title}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-[#6c7381]">{theme.text}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="content-wrap py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[52px] font-extrabold tracking-[-0.04em] text-[#0b1320]">Distinguished Speakers</h2>
              <p className="mt-2 max-w-xl text-[17px] leading-8 text-[#6c7381]">
                Meet the visionaries leading our keynote sessions and specialized workshops.
              </p>
            </div>
            <Link to="/speakers" className="font-label text-sm font-semibold text-[#40506a]">
              View all Speakers
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {mockData.speakers.map((speaker) => (
              <SpeakerCard key={speaker.name} speaker={speaker} />
            ))}
          </div>
        </section>

        <section className="bg-[#f7f7f8] py-16">
          <div className="content-wrap">
            <h2 className="font-headline text-[52px] font-extrabold tracking-[-0.04em] text-[#0b1320]">Conference Highlights</h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
              <Card className="rounded-[24px] border-0 bg-primary p-8 text-white shadow-none">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-headline text-[28px] font-bold">Crucial Milestones</h3>
                    <div className="mt-8 grid grid-cols-3 gap-6 text-sm text-white/70">
                      <div>
                        <p className="font-label text-[11px] uppercase tracking-[0.18em]">Submission</p>
                        <p className="mt-2 text-[22px] font-bold text-white">May 30, 2024</p>
                      </div>
                      <div>
                        <p className="font-label text-[11px] uppercase tracking-[0.18em]">Review Result</p>
                        <p className="mt-2 text-[22px] font-bold text-white">July 15, 2024</p>
                      </div>
                      <div>
                        <p className="font-label text-[11px] uppercase tracking-[0.18em]">Final Camera-Ready</p>
                        <p className="mt-2 text-[22px] font-bold text-white">Aug 20, 2024</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </Card>

              <Card className="rounded-[24px] border-0 bg-[#ffd48c] p-8 shadow-none">
                <h3 className="font-headline text-[28px] font-bold text-primary">Publication Opportunities</h3>
                <p className="mt-6 text-[16px] leading-8 text-[#5b4a30]">
                  Selected papers will be indexed in leading IEEE and ACM journals with high impact factors.
                </p>
              </Card>

              <Card className="rounded-[24px] border-0 p-8 shadow-none">
                <h3 className="font-headline text-[28px] font-bold text-primary">Global Networking</h3>
                <p className="mt-4 text-[16px] leading-8 text-[#6c7381]">
                  Connect with 1,500+ peers in specialized networking lounges.
                </p>
                <Link to="/explorer" className="mt-10 inline-flex font-label text-sm font-semibold text-primary">
                  Learn more
                </Link>
              </Card>

              <div className="overflow-hidden rounded-[24px]">
                <img
                  src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80"
                  alt="Zurich"
                  className="h-full min-h-[240px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary py-16 text-white">
          <div className="content-wrap flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-headline text-[52px] font-extrabold leading-[1.02] tracking-[-0.04em]">Secure your place at ISCP 2024</h2>
              <p className="mt-4 text-[17px] leading-8 text-white/72">
                Early bird registration ends in 14 days. Don’t miss the global gathering.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/register">
                <Button variant="soft" className="rounded-xl bg-[#ffd48c] px-8 text-primary">
                  Get Tickets
                </Button>
              </Link>
              <Link to="/action/brochure">
                <Button variant="light" className="rounded-xl border border-white/15 bg-white/5 px-8 text-white hover:bg-white/10">
                  Download Brochure
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
