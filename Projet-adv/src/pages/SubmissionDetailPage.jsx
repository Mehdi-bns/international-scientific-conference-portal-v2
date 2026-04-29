import { Link, useParams } from "react-router-dom";
import DashboardShell from "../components/layout/DashboardShell";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const submissions = {
  "ISCP-2024-041": {
    title: "Quantum-Assisted Neural Architectures for Large Language Models",
    status: "Accepted",
    submitted: "Aug 14, 2024",
    summary: "Accepted for presentation with minor editorial polishing requested before proceedings submission.",
  },
  "ISCP-2024-042": {
    title: "Sustainable Cryptography: Energy Efficiency in Decentralized Networks",
    status: "Under Review",
    submitted: "Sep 02, 2024",
    summary: "Currently with peer reviewers. Preliminary feedback focuses on benchmarking clarity and systems reproducibility.",
  },
  "ISCP-2024-043": {
    title: "Human-Robot Interaction Dynamics in Remote Surgical Procedures",
    status: "Draft",
    submitted: "Sep 11, 2024",
    summary: "Draft saved in progress. Final abstract and references are still pending before submission.",
  },
  "ISCP-2024-044": {
    title: "Analysis of Edge Computing Latency in Smart City Infrastructures",
    status: "Revision Requested",
    submitted: "Apr 12, 2024",
    summary: "Reviewer notes request stronger discussion around latency variance and deployment assumptions.",
  },
};

export default function SubmissionDetailPage() {
  const { submissionId } = useParams();
  const submission = submissions[submissionId] ?? submissions["ISCP-2024-041"];

  return (
    <DashboardShell title="Submission Detail">
      <Card className="mx-auto max-w-4xl rounded-[28px] p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-soft">{submissionId}</p>
            <h1 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.04em] text-primary">{submission.title}</h1>
          </div>
          <Badge tone={submission.status === "Accepted" ? "green" : submission.status === "Under Review" ? "gold" : submission.status === "Revision Requested" ? "red" : "gray"}>
            {submission.status}
          </Badge>
        </div>
        <div className="mt-8 grid gap-4 rounded-[22px] bg-[#f5f6f8] p-6 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-soft">Submitted</p>
            <p className="mt-2 text-lg font-semibold text-primary">{submission.submitted}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-soft">Current Status</p>
            <p className="mt-2 text-lg font-semibold text-primary">{submission.status}</p>
          </div>
        </div>
        <p className="mt-8 text-lg leading-8 text-soft">{submission.summary}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to={`/submit-paper?draft=${submissionId}`}>
            <Button>Edit Submission</Button>
          </Link>
          <Link to="/submissions">
            <Button variant="light" className="border border-line">
              Back to Submissions
            </Button>
          </Link>
        </div>
      </Card>
    </DashboardShell>
  );
}
