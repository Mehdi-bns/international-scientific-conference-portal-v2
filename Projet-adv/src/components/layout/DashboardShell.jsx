import { Bell, CircleUserRound, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardSidebar from "./DashboardSidebar";
import BackButton from "../ui/BackButton";
import Button from "../ui/Button";

export default function DashboardShell({ title, children }) {
  return (
    <div className="min-h-screen bg-background xl:grid xl:grid-cols-[250px_1fr]">
      <div className="hidden xl:block">
        <DashboardSidebar />
      </div>
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-line bg-white">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <BackButton />
              <h1 className="font-headline text-2xl font-extrabold text-primary">{title}</h1>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/explorer" className="text-soft transition hover:text-primary">
                Explore
              </Link>
              <Bell size={18} className="text-soft" />
              <Link to="/submit-paper">
                <Button size="sm" icon={Plus}>
                  New Submission
                </Button>
              </Link>
              <CircleUserRound size={20} className="text-primary" />
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
