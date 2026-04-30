import { Link, useParams } from "react-router-dom";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { algerianSpeakers } from "../data/conferenceData";

export default function SpeakerProfilePage() {
  const { speakerId } = useParams();
  const speaker = algerianSpeakers.find((item) => item.id === speakerId) ?? algerianSpeakers[0];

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
            <div className="rounded-2xl bg-[#f7f8f9] p-5">
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-soft">2026 Session</p>
              <p className="mt-2 font-headline text-xl font-bold text-primary">{speaker.topic}</p>
            </div>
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
