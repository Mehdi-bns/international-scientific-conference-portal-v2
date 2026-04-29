import PublicHeader from "../../components/layout/PublicHeader";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import { deriveConferenceChecklist, importantDates } from "../../utils/conferenceDerivedData";

export default function StaticDerivedExamplePage() {
  const checklist = deriveConferenceChecklist({ hasSubmission: true, isRegistered: true });

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-10">
        <h1 className="font-headline text-4xl font-extrabold text-ink">Derived conference planner</h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <h2 className="font-headline text-2xl font-bold">Important dates</h2>
            <ul className="mt-5 space-y-3">
              {importantDates.map((date) => (
                <li key={date.label} className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-soft">{date.label}</span>
                  <span className="font-semibold text-primary">{date.value}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h2 className="font-headline text-2xl font-bold">Participant checklist</h2>
            <ul className="mt-5 space-y-3">
              {checklist.map((item) => (
                <li key={item.label} className="flex items-center justify-between">
                  <span className="text-soft">{item.label}</span>
                  <Badge tone={item.done ? "teal" : "gray"}>{item.done ? "Done" : "Next"}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </main>
    </div>
  );
}
