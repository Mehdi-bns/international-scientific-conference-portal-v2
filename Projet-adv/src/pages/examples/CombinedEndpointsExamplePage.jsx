import { useEffect, useState } from "react";
import PublicHeader from "../../components/layout/PublicHeader";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import { conferenceService } from "../../services/conferenceService";

export default function CombinedEndpointsExamplePage() {
  const [workspace, setWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProgramWorkspace = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await conferenceService.getProgramWorkspace();
        setWorkspace(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProgramWorkspace();
  }, []);

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-10">
        <h1 className="font-headline text-4xl font-extrabold text-ink">Program workspace</h1>
        {loading ? <p className="mt-6 text-soft">Loading agenda, current session, and themes...</p> : null}
        {error ? <p className="mt-6 text-red-600">{error}</p> : null}
        {workspace ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
            <section className="space-y-4">
              {workspace.sessions.map((session) => (
                <Card key={session.id} className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="teal">{session.theme?.label || "General"}</Badge>
                    {workspace.currentSession?.id === session.id ? <Badge tone="gold">Live now</Badge> : null}
                  </div>
                  <h2 className="mt-4 font-headline text-2xl font-bold">{session.sessionTitle}</h2>
                  <p className="mt-2 text-sm text-soft">{session.description}</p>
                </Card>
              ))}
            </section>
            <aside className="space-y-4">
              <Card className="p-5">
                <h2 className="font-headline text-xl font-bold">Conference</h2>
                <p className="mt-2 text-sm text-soft">{workspace.conference?.name}</p>
              </Card>
              <Card className="p-5">
                <h2 className="font-headline text-xl font-bold">Themes</h2>
                <ul className="mt-4 space-y-2 text-sm text-soft">
                  {workspace.themes.map((theme) => (
                    <li key={theme._id}>{theme.label}</li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        ) : null}
      </main>
    </div>
  );
}
