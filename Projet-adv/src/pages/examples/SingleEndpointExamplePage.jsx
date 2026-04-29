import { useEffect, useState } from "react";
import PublicHeader from "../../components/layout/PublicHeader";
import Card from "../../components/ui/Card";
import { speakerApi } from "../../api/speakerApi";

export default function SingleEndpointExamplePage() {
  const [speakers, setSpeakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSpeakers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await speakerApi.getSpeakers();
        setSpeakers(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadSpeakers();
  }, []);

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-10">
        <h1 className="font-headline text-4xl font-extrabold text-ink">Speakers from one endpoint</h1>
        {loading ? <p className="mt-6 text-soft">Loading speakers...</p> : null}
        {error ? <p className="mt-6 text-red-600">{error}</p> : null}
        {!loading && !error ? (
          <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {speakers.map((speaker) => (
              <Card key={speaker._id} className="p-5">
                <h2 className="font-headline text-xl font-bold">{speaker.fullName}</h2>
                <p className="mt-2 text-sm text-soft">{speaker.affiliation || "Independent researcher"}</p>
                <p className="mt-4 text-sm font-semibold text-primary">{speaker.topic || "Topic pending"}</p>
              </Card>
            ))}
          </section>
        ) : null}
      </main>
    </div>
  );
}
