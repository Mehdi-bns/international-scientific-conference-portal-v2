import { Link, useParams } from "react-router-dom";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const events = {
  "clinical-ai": {
    title: "The Future of AI in Clinical Decision Support",
    track: "Digital Health",
    time: "Oct 12, 09:00 AM",
    location: "Main Auditorium",
    description:
      "A focused session on predictive systems, trust, and regulatory alignment in medicine, with a practical view of how hospitals deploy research models responsibly.",
  },
  genomics: {
    title: "Implementing Genomic Data in Pharmacy Practice",
    track: "Pharmacogenomics",
    time: "Oct 12, 11:30 AM",
    location: "Room SC-19",
    description:
      "This workshop covers realistic workflows for integrating genomic evidence into pharmacy teams and patient-facing decision support.",
  },
  ethics: {
    title: "Navigating Ethical Dilemmas in Rare Disease Treatments",
    track: "Ethics",
    time: "Oct 12, 02:00 PM",
    location: "Symposium Hall C",
    description:
      "A panel discussion on balancing access, clinical urgency, and long-term evidence building in rare disease care and advanced treatment policy.",
  },
};

export default function EventDetailPage() {
  const { eventId } = useParams();
  const event = events[eventId] ?? events["clinical-ai"];

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-12">
        <Card className="mx-auto max-w-4xl rounded-[28px] p-8 md:p-12">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{event.track}</p>
          <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-[-0.04em] text-primary md:text-5xl">{event.title}</h1>
          <div className="mt-6 grid gap-4 rounded-[22px] bg-[#f5f6f8] p-6 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-soft">Time</p>
              <p className="mt-2 text-lg font-semibold text-primary">{event.time}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-soft">Location</p>
              <p className="mt-2 text-lg font-semibold text-primary">{event.location}</p>
            </div>
          </div>
          <p className="mt-8 text-lg leading-8 text-soft">{event.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/agenda">
              <Button>Open Agenda</Button>
            </Link>
            <Link to="/register">
              <Button variant="light" className="border border-line">
                Register
              </Button>
            </Link>
          </div>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
