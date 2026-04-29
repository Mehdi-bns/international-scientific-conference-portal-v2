import { Link } from "react-router-dom";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Card from "../ui/Card";

export default function SpeakerCard({ speaker }) {
  return (
    <Card className="overflow-hidden rounded-[28px] p-0">
      <div className="aspect-[0.95] overflow-hidden bg-slate-200">
        <img src={speaker.image} alt={speaker.name} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <Badge tone={speaker.tone}>{speaker.track}</Badge>
          <span className="text-xs text-soft">{speaker.country}</span>
        </div>
        <div>
          <h3 className="font-headline text-xl font-bold text-ink">{speaker.name}</h3>
          <p className="mt-1 text-sm text-soft">{speaker.role}</p>
        </div>
        <ul className="space-y-1 text-sm text-soft">
          {speaker.tags.map((tag) => (
            <li key={tag}>• {tag}</li>
          ))}
        </ul>
        <Link to={`/speakers/${speaker.id}`}>
          <Button variant="light" className="w-full border border-line">
            View Profile
          </Button>
        </Link>
      </div>
    </Card>
  );
}
