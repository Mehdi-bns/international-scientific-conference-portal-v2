import { Link, useParams } from "react-router-dom";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const speakers = {
  "elena-vos": {
    name: "Dr. Elena Vos",
    role: "Oxford University",
    specialty: "Keynote Speaker",
    bio: "Elena Vos leads interdisciplinary work at the intersection of neuroscience, quantum biological systems, and translational research strategy.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  "julian-grant": {
    name: "Prof. Julian Grant",
    role: "ETH Zurich",
    specialty: "Panel Lead",
    bio: "Julian Grant is known for systems-level sustainability research and industrial decarbonization frameworks.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  "sarah-chen": {
    name: "Dr. Sarah Chen",
    role: "MIT Media Lab",
    specialty: "Workshop Speaker",
    bio: "Sarah Chen explores collaborative intelligence, ethical interfaces, and the future of human-centered research platforms.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80",
  },
};

export default function SpeakerProfilePage() {
  const { speakerId } = useParams();
  const speaker = speakers[speakerId] ?? speakers["elena-vos"];

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-12">
        <Card className="mx-auto grid max-w-5xl gap-8 rounded-[30px] p-8 md:grid-cols-[320px_1fr] md:p-10">
          <img src={speaker.image} alt={speaker.name} className="h-[360px] w-full rounded-[24px] object-cover" />
          <div className="space-y-5">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{speaker.specialty}</p>
            <h1 className="font-headline text-4xl font-extrabold tracking-[-0.04em] text-primary">{speaker.name}</h1>
            <p className="text-lg font-medium text-soft">{speaker.role}</p>
            <p className="max-w-2xl text-lg leading-8 text-soft">{speaker.bio}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/speakers">
                <Button>Back to Speakers</Button>
              </Link>
              <Link to="/agenda">
                <Button variant="light" className="border border-line">
                  View Agenda
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
