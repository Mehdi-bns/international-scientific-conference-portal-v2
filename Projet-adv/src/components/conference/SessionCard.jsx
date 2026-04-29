import { Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Card from "../ui/Card";

export default function SessionCard({ session }) {
  return (
    <Card className="overflow-hidden rounded-[28px] p-0">
      <div className="aspect-[1.4] overflow-hidden">
        <img src={session.image} alt={session.title} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center gap-2">
          <Badge tone="teal">{session.type}</Badge>
          <Badge tone="gold">{session.category}</Badge>
        </div>
        <div>
          <h3 className="font-headline text-xl font-bold">{session.title}</h3>
          <p className="mt-2 text-sm leading-6 text-soft">{session.description}</p>
        </div>
        <div className="space-y-2 text-sm text-soft">
          <div className="flex items-center gap-2">
            <Clock3 size={15} />
            {session.time}
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={15} />
            {session.location}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-primary">{session.speaker}</span>
          <Link to={`/events/${session.id}`}>
            <Button variant="ghost" className="px-0 text-secondary">
              Details →
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
