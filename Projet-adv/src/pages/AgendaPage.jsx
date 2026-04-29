import { Link } from "react-router-dom";
import { Download, MapPin } from "lucide-react";
import { useState } from "react";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const mockData = {
  tracks: ["Quantum Computing", "Biotech Ethics", "Sustainable Energy", "Neural Networks"],
  days: ["Day 1", "Day 2", "Day 3"],
  morning: [
    {
      time: "09:00 AM",
      duration: "60 mins",
      tag: "Keynote",
      room: "Main Auditorium",
      title: "The Future of Scientific Collaboration",
      text: "A deep dive into how distributed networks are accelerating research cycles across continents.",
      speaker: "Dr. Robert Chen",
    },
    {
      time: "10:30 AM",
      duration: "90 mins",
      tag: "Panel",
      room: "Hall B",
      title: "Ethics in Autonomous Discovery Systems",
      text: "A moderated debate on the governance of AI-driven laboratories and the legal implications of automated science.",
      speaker: "Multiple Speakers",
    },
  ],
  afternoon: [
    {
      time: "12:30 PM",
      duration: "60 mins",
      tag: "Break",
      room: "Garden Plaza",
      title: "Networking Lunch & Poster Session",
      text: "Informal peer exchange and poster discovery across the morning tracks.",
      speaker: "Open floor",
    },
    {
      time: "02:00 PM",
      duration: "45 mins",
      tag: "Track A",
      room: "Room 4",
      title: "Quantum Supremacy in Materials Science",
      text: "A focused technical session on computation-heavy experiments and reproducibility pipelines.",
      speaker: "Dr. Elena Volkov",
    },
  ],
};

export default function AgendaPage() {
  const [activeDay, setActiveDay] = useState("Day 1");

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="eyebrow">Event Timeline</p>
            <h1 className="mt-3 font-headline text-5xl font-extrabold text-ink">Conference Schedule</h1>
          </div>
          <div className="flex gap-2 rounded-full bg-white p-1 shadow-panel">
            {mockData.days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${
                  activeDay === day ? "bg-primary text-white" : "text-soft"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
          <div className="space-y-5">
            <Card className="p-5">
              <p className="font-headline text-lg font-bold">Focus Tracks</p>
              <ul className="mt-4 space-y-3 text-sm text-soft">
                {mockData.tracks.map((track) => (
                  <li key={track} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    {track}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="bg-primary p-6 text-white">
              <p className="font-headline text-2xl font-extrabold">Download Full Program (PDF)</p>
              <p className="mt-3 text-sm text-white/70">Get the agenda</p>
              <Link to="/action/program">
                <Button variant="soft" className="mt-6 w-full" icon={Download}>
                  Download
                </Button>
              </Link>
            </Card>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="font-headline text-2xl font-bold">Morning Sessions</h2>
              <div className="mt-5 space-y-4">
                {mockData.morning.map((item, index) => (
                  <Card
                    key={item.title}
                    className={`grid gap-5 p-6 md:grid-cols-[120px_1fr] ${index === 1 ? "border-accent shadow-[0_0_0_1px_rgba(217,164,65,0.5),0_24px_40px_rgba(217,164,65,0.12)]" : ""}`}
                  >
                    <div>
                      <p className="font-headline text-lg font-extrabold text-primary">{item.time}</p>
                      <p className="text-sm text-soft">{item.duration}</p>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={item.tag === "Panel" ? "gold" : "teal"}>{item.tag}</Badge>
                        <Badge tone="gray">{item.room}</Badge>
                        {index === 1 ? <Badge tone="gold">Happening Now</Badge> : null}
                      </div>
                      <h3 className="mt-4 font-headline text-2xl font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-soft">{item.text}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                        <MapPin size={14} />
                        {item.speaker}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold">Afternoon Sessions</h2>
              <div className="mt-5 space-y-4">
                {mockData.afternoon.map((item) => (
                  <Card key={item.title} className="grid gap-5 p-6 md:grid-cols-[120px_1fr]">
                    <div>
                      <p className="font-headline text-lg font-extrabold text-primary">{item.time}</p>
                      <p className="text-sm text-soft">{item.duration}</p>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={item.tag === "Break" ? "gray" : "teal"}>{item.tag}</Badge>
                        <Badge tone="gray">{item.room}</Badge>
                      </div>
                      <h3 className="mt-4 font-headline text-2xl font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-soft">{item.text}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                        <MapPin size={14} />
                        {item.speaker}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
