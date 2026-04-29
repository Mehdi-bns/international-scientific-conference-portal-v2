import { Link, useNavigate } from "react-router-dom";
import { FileText, Plus, UploadCloud } from "lucide-react";
import { useState } from "react";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";

const mockData = {
  deadline: "October 15, 2024",
  categories: ["AI & Medicine", "Digital Health", "Clinical Research", "Pharmacology"],
};

export default function PaperSubmissionPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "Machine Learning Interpretability in Clinical Risk Models",
    track: "AI & Medicine",
    category: "Clinical Research",
    abstract:
      "Present an abstract summary of your research in 300 to 500 words, covering objectives, methods, findings, and conclusions.",
    authors: [{ name: "Dr. Jane Doe", affiliation: "International Med Lab" }],
    fileName: "submission_draft.pdf",
  });

  return (
    <div className="page-shell">
      <PublicHeader ctaLabel="Register" ctaTo="/register" showBackButton />
      <main className="content-wrap py-8">
        <div className="max-w-3xl">
          <h1 className="font-headline text-5xl font-extrabold text-primary">Paper Submission</h1>
          <p className="mt-4 text-lg leading-8 text-soft">
            Submit your scientific contribution to ISCP 2024. Follow the structured format below to ensure a smooth review process.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <Card className="grid gap-5 lg:grid-cols-[1fr_260px]">
              <div className="rounded-[20px] border border-accent/40 bg-[#fff7e8] p-5">
                <h2 className="font-headline text-xl font-bold">Submission Guidelines</h2>
                <p className="mt-3 text-sm leading-7 text-soft">
                  Original research only. Use IEEE or APA referencing where relevant. Accepted formats include PDF manuscripts and supplemental cover letters.
                </p>
              </div>
              <div className="rounded-[20px] bg-primary p-5 text-white">
                <Badge tone="gold">Final Deadline</Badge>
                <p className="mt-4 text-3xl font-extrabold">{mockData.deadline}</p>
                <p className="mt-2 text-sm text-white/70">Academic track closes soon.</p>
              </div>
            </Card>

            <Card className="space-y-8 p-6">
              <section className="space-y-4">
                <h2 className="font-headline text-2xl font-bold">Paper Details</h2>
                <Input
                  label="Paper Title"
                  value={form.title}
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Select value={form.track} onChange={(event) => setForm((current) => ({ ...current, track: event.target.value }))} label="Conference Track">
                    {mockData.categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </Select>
                  <Select
                    value={form.category}
                    onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                    label="Paper Type"
                  >
                    {mockData.categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </Select>
                </div>
                <label className="block space-y-2">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">Abstract</span>
                  <textarea
                    value={form.abstract}
                    onChange={(event) => setForm((current) => ({ ...current, abstract: event.target.value }))}
                    className="min-h-36 w-full rounded-2xl border border-line bg-[#f4f5f6] p-4 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </label>
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-2xl font-bold">Author Information</h2>
                  <Button
                    variant="light"
                    size="sm"
                    icon={Plus}
                    className="border border-line"
                    onClick={() =>
                      setForm((current) => ({
                        ...current,
                        authors: [...current.authors, { name: "Co-author", affiliation: "Research Institute" }],
                      }))
                    }
                  >
                    Add Author
                  </Button>
                </div>
                <div className="space-y-4 rounded-[20px] border border-line bg-[#fbfbfb] p-4">
                  {form.authors.map((author, index) => (
                    <div key={`${author.name}-${index}`} className="grid gap-4 md:grid-cols-2">
                      <Input label={index === 0 ? "Author Name" : "Co-Author"} value={author.name} readOnly />
                      <Input label={index === 0 ? "Institution" : "Affiliation"} value={author.affiliation} readOnly />
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-headline text-2xl font-bold">Upload Manuscript</h2>
                <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-line bg-[#fafafa] px-6 py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 text-primary">
                    <FileText size={24} />
                  </div>
                  <p className="mt-4 font-headline text-xl font-bold">Drag & drop your manuscript PDF</p>
                  <p className="mt-2 text-sm text-soft">Currently selected file: {form.fileName}</p>
                  <Link to="/action/author-kit">
                    <Button variant="light" className="mt-6 border border-line" icon={UploadCloud}>
                      Select File
                    </Button>
                  </Link>
                </div>
              </section>

              <div className="flex items-center justify-between border-t pt-6">
                <p className="text-sm text-soft">You can save your progress and return to finish the submission later.</p>
                <Button onClick={() => navigate("/submissions/ISCP-2024-043")}>Submit Manuscript</Button>
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card className="bg-primary p-6 text-white">
              <h3 className="font-headline text-2xl font-extrabold">Submission Progress</h3>
              <div className="mt-5 h-2 rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-accent" />
              </div>
              <p className="mt-3 text-sm text-white/75">Draft is 75% complete. Final review pending.</p>
            </Card>
            <Card className="p-5">
              <h4 className="font-headline text-lg font-bold">Need help?</h4>
              <p className="mt-2 text-sm leading-7 text-soft">
                The program team can help with formatting, metadata requirements, and research category mapping.
              </p>
            </Card>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
