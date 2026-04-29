import { Grid2x2, List, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import SessionCard from "../components/conference/SessionCard";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";

const mockData = {
  categories: ["Pharmacogenomics", "Digital Health", "Ethics in AI", "Oncology Updates"],
  sessions: [
    {
      id: "clinical-ai",
      title: "The Future of AI in Clinical Decision Support",
      description: "Explore how adaptive clinical systems accelerate precision medicine while remaining human-centered.",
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
      description: "A hands-on workshop covering the practical integration of pharmacogenomics into daily care.",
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
      description: "A discussion on balancing patient urgency, accessibility, and long-term evidence-building.",
      type: "Panel",
      category: "Ethics",
      time: "Oct 12, 02:00 PM",
      location: "Symposium Hall C",
      speaker: "Dr. Elena Vance",
      image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
    },
  ],
};

export default function EventExplorerPage() {
  const [view, setView] = useState("grid");
  const [filters, setFilters] = useState({
    query: "",
    date: "All Dates",
    type: "All Types",
  });

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main>
        <section className="relative overflow-hidden bg-primary py-20 text-white">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,18,41,0.78),rgba(0,18,41,0.78)),url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
          <div className="content-wrap relative z-10">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="font-headline text-5xl font-extrabold">Discover ISCP Events</h1>
              <p className="mt-4 text-lg text-white/75">
                Explore keynote sessions, workshops, and panels tailored to advancing clinical pharmacy research and practice.
              </p>
            </div>
            <div className="panel mx-auto mt-10 max-w-4xl rounded-[24px] bg-white p-4 text-ink">
              <div className="grid gap-3 lg:grid-cols-[1.6fr_0.8fr_0.8fr_auto]">
                <Input
                  value={filters.query}
                  onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
                  placeholder="Search events, speakers, or topics..."
                />
                <Select value={filters.date} onChange={(event) => setFilters((current) => ({ ...current, date: event.target.value }))}>
                  <option>All Dates</option>
                  <option>Day 1</option>
                  <option>Day 2</option>
                  <option>Day 3</option>
                </Select>
                <Select value={filters.type} onChange={(event) => setFilters((current) => ({ ...current, type: event.target.value }))}>
                  <option>All Types</option>
                  <option>Keynote</option>
                  <option>Workshop</option>
                  <option>Panel</option>
                </Select>
                <Button className="w-full lg:w-auto">Search</Button>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {mockData.categories.map((category, index) => (
                <button
                  key={category}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    index === 0 ? "bg-secondary text-white" : "bg-white/10 text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="content-wrap py-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-headline text-3xl font-extrabold text-primary">Upcoming Sessions</h2>
              <p className="mt-2 text-soft">Showing events matching your criteria.</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setView("grid")}
                className={`rounded-xl p-3 ${view === "grid" ? "bg-primary text-white" : "bg-white text-soft"}`}
              >
                <Grid2x2 size={18} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`rounded-xl p-3 ${view === "list" ? "bg-primary text-white" : "bg-white text-soft"}`}
              >
                <List size={18} />
              </button>
              <button className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-soft shadow-panel">
                <SlidersHorizontal size={16} />
                Filters
              </button>
            </div>
          </div>
          <div className={`mt-8 grid gap-6 ${view === "grid" ? "xl:grid-cols-3" : "grid-cols-1"}`}>
            {mockData.sessions.map((session) => (
              <SessionCard key={session.title} session={session} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button variant="light" className="border border-line">
              Load More Events
            </Button>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
