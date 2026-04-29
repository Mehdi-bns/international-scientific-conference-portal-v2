import { ArrowRight, Download, FileBadge2, LifeBuoy, Share2, Wallet } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const actions = {
  payment: {
    title: "Payment Center",
    eyebrow: "Registration",
    description: "Finalize your conference payment, review your selected plan, and download your invoice once processed.",
    icon: FileBadge2,
    ctaLabel: "Return to Dashboard",
    ctaTo: "/dashboard",
  },
  support: {
    title: "Support Center",
    eyebrow: "Help Desk",
    description: "Reach the editorial and conference support team for formatting help, registration issues, and portal troubleshooting.",
    icon: LifeBuoy,
    ctaLabel: "Open Submissions",
    ctaTo: "/submissions",
  },
  brochure: {
    title: "Conference Brochure",
    eyebrow: "Downloads",
    description: "Access the latest conference overview, speaker highlights, and sponsorship information in brochure format.",
    icon: Download,
    ctaLabel: "Back to Home",
    ctaTo: "/",
  },
  "author-kit": {
    title: "Author Kit",
    eyebrow: "Downloads",
    description: "Download the author guide, formatting checklist, template recommendations, and submission preparation notes.",
    icon: Download,
    ctaLabel: "Back to Submissions",
    ctaTo: "/submissions",
  },
  program: {
    title: "Full Conference Program",
    eyebrow: "Agenda",
    description: "Review the complete program booklet with tracks, keynote blocks, room assignments, and networking sessions.",
    icon: Download,
    ctaLabel: "Return to Agenda",
    ctaTo: "/agenda",
  },
  "invitation-letter": {
    title: "Invitation Letter",
    eyebrow: "Documents",
    description: "This section is prepared for official invitation letters and visa-support documentation for registered delegates.",
    icon: FileBadge2,
    ctaLabel: "Back to Dashboard",
    ctaTo: "/dashboard",
  },
  "hotel-rates": {
    title: "Hotel Booking Rates",
    eyebrow: "Travel",
    description: "See negotiated lodging options, preferred conference hotels, and transportation notes for the event.",
    icon: FileBadge2,
    ctaLabel: "Back to Dashboard",
    ctaTo: "/dashboard",
  },
  "certificate-share": {
    title: "Share Certificate",
    eyebrow: "Certificates",
    description: "Prepare a social-ready summary of your attendance certificate for LinkedIn and other professional channels.",
    icon: Share2,
    ctaLabel: "Return to Certificate",
    ctaTo: "/certificates",
  },
  wallet: {
    title: "Wallet Pass",
    eyebrow: "Certificates",
    description: "Save a digital certificate card and keep your attendance proof handy for future verification.",
    icon: Wallet,
    ctaLabel: "Return to Certificate",
    ctaTo: "/certificates",
  },
  "certificate-pdf": {
    title: "Certificate PDF",
    eyebrow: "Certificates",
    description: "Generate or download the official PDF version of your attendance certificate for records and sharing.",
    icon: Download,
    ctaLabel: "Return to Certificate",
    ctaTo: "/certificates",
  },
};

export default function ActionPage() {
  const { actionId } = useParams();
  const action = actions[actionId] ?? actions.support;
  const Icon = action.icon;

  return (
    <div className="page-shell">
      <PublicHeader showBackButton />
      <main className="content-wrap py-12">
        <Card className="mx-auto max-w-4xl rounded-[28px] p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-4">
              <p className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{action.eyebrow}</p>
              <h1 className="font-headline text-4xl font-extrabold tracking-[-0.04em] text-primary md:text-5xl">
                {action.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-soft">{action.description}</p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
              <Icon size={28} />
            </div>
          </div>

          <div className="mt-10 rounded-[22px] bg-[#f5f6f8] p-6">
            <p className="text-sm leading-7 text-soft">
              This destination is now connected to the UI so the workflow no longer stops when the related action is clicked.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to={action.ctaTo}>
              <Button icon={ArrowRight}>{action.ctaLabel}</Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="light" className="border border-line">
                Open Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
