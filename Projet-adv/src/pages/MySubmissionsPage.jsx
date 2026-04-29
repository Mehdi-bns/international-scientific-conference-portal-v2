import { Link } from "react-router-dom";
import { Eye, FilePenLine, MessageSquareText } from "lucide-react";
import DashboardShell from "../components/layout/DashboardShell";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import StatCard from "../components/conference/StatCard";

const mockData = {
  stats: [
    { label: "Total Submitted", value: "04" },
    { label: "Accepted", value: "02" },
    { label: "Under Review", value: "01" },
    { label: "Next Deadline", value: "Oct 15, 2024" },
  ],
  submissions: [
    {
      title: "Quantum-Assisted Neural Architectures for Large Language Models",
      id: "ISCP-2024-041",
      status: "Accepted",
      date: "Aug 14, 2024",
    },
    {
      title: "Sustainable Cryptography: Energy Efficiency in Decentralized Networks",
      id: "ISCP-2024-042",
      status: "Under Review",
      date: "Sep 02, 2024",
    },
    {
      title: "Human-Robot Interaction Dynamics in Remote Surgical Procedures",
      id: "ISCP-2024-043",
      status: "Draft",
      date: "Sep 11, 2024",
    },
    {
      title: "Analysis of Edge Computing Latency in Smart City Infrastructures",
      id: "ISCP-2024-044",
      status: "Revision Requested",
      date: "Apr 12, 2024",
    },
  ],
};

export default function MySubmissionsPage() {
  return (
    <DashboardShell title="My Submissions">
      <div className="space-y-6">
        <p className="max-w-3xl text-lg leading-8 text-soft">
          Track the status of your academic contributions. Manage your drafts, view peer review feedback, and complete your registration steps.
        </p>

        <div className="grid gap-4 xl:grid-cols-4">
          {mockData.stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>

        <Card className="overflow-hidden p-0">
          <div className="grid grid-cols-[1.5fr_140px_140px_100px] bg-[#f7f8f9] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-soft">
            <div>Research Title</div>
            <div>Status</div>
            <div>Date Submitted</div>
            <div>Action</div>
          </div>
          <div>
            {mockData.submissions.map((item) => (
              <div key={item.id} className="grid grid-cols-[1.5fr_140px_140px_100px] items-center border-t border-line px-6 py-5">
                <div>
                  <p className="font-medium text-primary">{item.title}</p>
                  <p className="mt-1 text-sm text-soft">{item.id}</p>
                </div>
                <div>
                  <Badge
                    tone={
                      item.status === "Accepted"
                        ? "green"
                        : item.status === "Under Review"
                          ? "gold"
                          : item.status === "Revision Requested"
                            ? "red"
                            : "gray"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
                <div className="text-sm text-soft">{item.date}</div>
                <div className="flex gap-3 text-soft">
                  <Link to={`/submissions/${item.id}`} className="hover:text-primary">
                    <Eye size={16} />
                  </Link>
                  <Link to={`/submit-paper?draft=${item.id}`} className="hover:text-primary">
                    <FilePenLine size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-8">
            <h3 className="font-headline text-3xl font-extrabold">Need assistance with your submission?</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-soft">
              Our editorial team is available to help with formatting guidelines, submission portal issues, or track-specific questions.
            </p>
            <div className="mt-6 flex gap-4">
              <Link to="/action/support">
                <Button icon={MessageSquareText}>Contact Support</Button>
              </Link>
              <Link to="/action/author-kit">
                <Button variant="light" className="border border-line">
                  Download Author Kit
                </Button>
              </Link>
            </div>
          </Card>
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
            alt="Workspace"
            className="h-full w-full rounded-[30px] object-cover shadow-panel"
          />
        </div>
      </div>
    </DashboardShell>
  );
}
