import { Link } from "react-router-dom";
import { CheckCircle2, Download, Printer, Save } from "lucide-react";
import DashboardShell from "../components/layout/DashboardShell";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const mockData = {
  participant: {
    name: "Dr. Alex Smith",
    role: "Conference Research Fellow",
    event: "ISCP 2024",
    dates: "October 10th to 15th, 2024",
    location: "London, UK",
  },
};

export default function CertificatePreviewPage() {
  return (
    <DashboardShell title="Certificate Preview">
      <div className="space-y-6">
        <Card className="flex flex-wrap items-center justify-between gap-4 border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 text-emerald-600" size={20} />
            <div>
              <h2 className="font-headline text-xl font-bold text-emerald-800">Verification Successful</h2>
              <p className="mt-1 text-sm text-emerald-700">
                Your eligibility for the attendance certificate has been verified for all sessions of ISCP 2024.
              </p>
            </div>
          </div>
          <Badge tone="teal">Issued pattern active</Badge>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
          <div className="space-y-5">
            <Card className="space-y-4 p-5">
              <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-soft">Details</p>
              <div className="space-y-3 text-sm text-soft">
                <div>
                  <p className="font-medium text-primary">Recipient Name</p>
                  <p>{mockData.participant.name}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">Conference</p>
                  <p>{mockData.participant.event}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">Dates</p>
                  <p>{mockData.participant.dates}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">Location</p>
                  <p>{mockData.participant.location}</p>
                </div>
              </div>
            </Card>
            <Card className="bg-primary p-5 text-white">
              <h3 className="font-headline text-xl font-bold">Next Steps</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                You can now share your achievement directly or preserve official records as a PDF file.
              </p>
              <Link to="/action/certificate-share">
                <Button variant="soft" className="mt-5 w-full">
                  Add to LinkedIn
                </Button>
              </Link>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="mx-auto max-w-3xl rounded-[8px] bg-white p-6 shadow-[0_30px_60px_rgba(0,18,41,0.14)]">
                <div className="rounded-[4px] border-[6px] border-primary px-10 py-12 shadow-[inset_0_0_0_4px_#d9a441]">
                  <div className="text-center">
                    <p className="font-label text-sm font-semibold uppercase tracking-[0.2em] text-primary">Certificate of Attendance</p>
                    <h2 className="mt-8 font-headline text-5xl font-extrabold text-primary">{mockData.participant.name}</h2>
                    <p className="mt-6 text-lg leading-8 text-soft">
                      has successfully attended and participated in the International Scientific Conference Portal 2024,
                      held virtually and onsite from {mockData.participant.dates}.
                    </p>
                    <div className="mt-14 grid gap-8 md:grid-cols-3">
                      <div className="rounded-2xl border border-line p-6">
                        <div className="mb-4 h-12 rounded-xl bg-slate-800" />
                        <p className="text-xs uppercase tracking-[0.18em] text-soft">Conference Chair</p>
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-accent text-accent">
                          ISCP
                        </div>
                      </div>
                      <div className="rounded-2xl border border-line p-6">
                        <div className="mb-4 h-12 rounded-xl bg-slate-100" />
                        <p className="text-xs uppercase tracking-[0.18em] text-soft">Verification Seal</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/action/certificate-pdf">
                <Button variant="light" className="border border-line" icon={Printer}>
                  Print Version
                </Button>
              </Link>
              <Link to="/action/wallet">
                <Button icon={Save}>Save to Wallet</Button>
              </Link>
              <Link to="/action/certificate-pdf">
                <Button variant="secondary" icon={Download}>
                  Download PDF
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
