import { Search } from "lucide-react";
import { useState } from "react";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import SpeakerCard from "../components/conference/SpeakerCard";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import { algerianSpeakers } from "../data/conferenceData";

const mockData = {
  speakers: algerianSpeakers,
};

export default function SpeakersPage() {
  const [filters, setFilters] = useState({
    query: "",
    track: "All Tracks",
    location: "All Locations",
  });

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-10">
        <section className="panel overflow-hidden rounded-[30px] bg-primary p-8 text-white md:p-12">
          <p className="eyebrow">Conference | Academic Staff</p>
          <h1 className="mt-4 max-w-lg font-headline text-5xl font-extrabold leading-tight">
            Our Distinguished <span className="text-accent">Speakers</span>
          </h1>
          <p className="mt-4 max-w-xl text-white/72">
            Engage with Algerian professors and researchers shaping the 2026 conversation on AI, energy, data, and secure digital infrastructure.
          </p>
        </section>

        <section className="mt-10 panel rounded-[26px] p-5">
          <div className="grid gap-3 lg:grid-cols-[1.5fr_0.8fr_0.8fr_auto]">
            <Input
              value={filters.query}
              onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
              placeholder="Search by name, institution, or topic..."
            />
            <Select value={filters.track} onChange={(event) => setFilters((current) => ({ ...current, track: event.target.value }))}>
              <option>All Tracks</option>
              <option>Keynote</option>
              <option>Panel</option>
              <option>Featured</option>
              <option>Workshop</option>
            </Select>
            <Select
              value={filters.location}
              onChange={(event) => setFilters((current) => ({ ...current, location: event.target.value }))}
            >
              <option>All Locations</option>
              <option>Algeria</option>
            </Select>
            <Button icon={Search}>Apply Filters</Button>
          </div>
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-3">
          {mockData.speakers.map((speaker) => (
            <SpeakerCard key={speaker.name} speaker={speaker} />
          ))}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
