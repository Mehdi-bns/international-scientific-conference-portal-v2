import { Link } from "react-router-dom";
import { Eye, FileText, ReceiptText } from "lucide-react";
import DashboardShell from "../components/layout/DashboardShell";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import StatCard from "../components/conference/StatCard";

const mockData = {
  stats: [
    { label: "Registration", value: "Payment Required", accent: "Pending" },
    { label: "Submissions", value: "02", detail: "Total papers" },
    { label: "Latest Status", value: "Under Review", detail: "Editorial board" },
    { label: "Certificates", value: "Not Ready", detail: "Post-event" },
  ],
  contributions: [
    { id: "ISCP-2026-041", title: "Explainable AI Assistants for Algerian University Services", status: "Accepted" },
    { id: "ISCP-2026-042", title: "Solar Forecasting for Photovoltaic/Thermal Campus Systems", status: "Under Review" },
  ],
};

export default function UserDashboardPage() {
  return (
    <DashboardShell title="Dashboard">
      <div className="space-y-6">
        <Card className="overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(217,164,65,0.12),transparent_30%),linear-gradient(135deg,#102844_0%,#142f52_100%)] p-8 text-white">
          <h2 className="font-headline text-4xl font-extrabold">Welcome back, Amina Belhadj</h2>
          <p className="mt-3 max-w-2xl text-white/75">
            Your research contribution for ISCP 2026 is active in the portal. You have 3 pending notifications regarding registration, formatting, and final submission steps.
          </p>
        </Card>

        <div className="grid gap-4 xl:grid-cols-4">
          {mockData.stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <Card className="space-y-4 p-6">
              <h3 className="font-headline text-xl font-bold">Conference Participation</h3>
              <div className="rounded-2xl bg-[#f7f8f9] p-4">
                <p className="text-sm text-soft">Registration ID</p>
                <p className="mt-1 font-headline text-2xl font-extrabold text-primary">ISCP-2026-8921</p>
              </div>
              <div className="rounded-2xl bg-[#f7f8f9] p-4">
                <p className="text-sm text-soft">Type</p>
                <p className="mt-1 font-medium text-primary">Full Academic Delegate</p>
              </div>
              <Link to="/action/payment">
                <Button variant="secondary" className="w-full">
                  Complete Payment
                </Button>
              </Link>
              <div className="rounded-2xl border border-line bg-white p-4">
                <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-soft">Quick Links</p>
                <ul className="mt-3 space-y-3 text-sm text-soft">
                  <li>
                    <Link to="/action/invitation-letter" className="hover:text-primary">
                      Download Invitation Letter
                    </Link>
                  </li>
                  <li>
                    <Link to="/action/hotel-rates" className="hover:text-primary">
                      Hotel Booking Rates
                    </Link>
                  </li>
                  <li>
                    <Link to="/agenda" className="hover:text-primary">
                      Conference Schedule
                    </Link>
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-xl font-bold">Research Contributions</h3>
                <Link to="/submissions">
                  <Button variant="ghost" className="px-0 text-secondary">
                    View All Submissions
                  </Button>
                </Link>
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f7f8f9] text-soft">
                    <tr>
                      <th className="px-4 py-3">Paper ID</th>
                      <th className="px-4 py-3">Title</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.contributions.map((item) => (
                      <tr key={item.id} className="border-t border-line">
                        <td className="px-4 py-4 font-medium text-primary">{item.id}</td>
                        <td className="px-4 py-4">{item.title}</td>
                        <td className="px-4 py-4">
                          <Badge tone={item.status === "Accepted" ? "green" : "gold"}>{item.status}</Badge>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex gap-3 text-soft">
                            <Link to={`/submissions/${item.id}`} className="hover:text-primary">
                              <Eye size={16} />
                            </Link>
                            <Link to={`/submit-paper?draft=${item.id}`} className="hover:text-primary">
                              <FileText size={16} />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card className="flex items-start gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/5 text-primary">
                <ReceiptText size={20} />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold">Ready to present?</h3>
                <p className="mt-2 max-w-xl text-sm leading-7 text-soft">
                  Submit your final camera-ready version by October 20th, 2026 to be included in the proceedings book. Don&apos;t forget to check the formatting guidelines.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
