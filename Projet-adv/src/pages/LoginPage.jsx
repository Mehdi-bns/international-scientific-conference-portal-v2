import { ArrowRight, Building2, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthSplitLayout from "../components/layout/AuthSplitLayout";
import Button from "../components/ui/Button";

const mockData = {
  email: "amina.belhadj@usthb.dz",
  password: "password123",
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: mockData.email,
    password: mockData.password,
    remember: false,
  });

  return (
    <AuthSplitLayout
      aside={
        <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#102844_0%,#0f2743_100%)] px-10 py-10 xl:px-14 xl:py-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_75%,rgba(132,180,237,0.18),transparent_12%),radial-gradient(circle_at_24%_71%,rgba(132,180,237,0.16),transparent_10%),radial-gradient(circle_at_37%_81%,rgba(132,180,237,0.16),transparent_10%),radial-gradient(circle_at_58%_72%,rgba(132,180,237,0.14),transparent_11%),radial-gradient(circle_at_72%_84%,rgba(132,180,237,0.14),transparent_9%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))]" />
          <div className="relative flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffc85d] text-primary shadow-lg shadow-black/10">
              <Building2 size={20} />
            </div>
            <div className="font-headline text-[24px] font-extrabold tracking-tight text-white xl:text-[28px]">ISCP 2026</div>
          </div>

          <div className="relative space-y-6">
            <h1 className="max-w-lg font-headline text-[54px] font-extrabold leading-[0.98] tracking-[-0.05em] text-white xl:text-[64px]">
              Advancing Algerian <span className="text-[#ffc85d]">Research</span> & Innovation.
            </h1>
            <p className="max-w-lg text-[16px] leading-8 text-[#95a5c0] xl:text-[18px] xl:leading-9">
              Access the International Scientific Conference Portal to manage 2026 submissions, review program updates, and connect with Algerian academic leaders.
            </p>
          </div>

          <div className="relative flex items-start gap-4">
            <div className="mt-1 h-12 w-[3px] rounded-full bg-[#ffc85d]" />
            <p className="max-w-lg text-[15px] italic leading-7 text-[#95a5c0] xl:text-[16px] xl:leading-8">
              "Knowledge is the light that guides humanity toward a sustainable future."
            </p>
          </div>
        </div>
      }
    >
      <div className="w-full max-w-[460px] space-y-7">
        <div>
          <h2 className="font-headline text-[42px] font-extrabold tracking-[-0.04em] text-[#0b1931] xl:text-[48px]">Welcome Back</h2>
          <p className="mt-2 text-[17px] text-[#424b57] xl:text-[18px]">Please enter your academic credentials to proceed.</p>
        </div>

        <div className="space-y-5">
          <label className="block space-y-3">
            <span className="font-label text-[14px] font-semibold uppercase tracking-[0.08em] text-[#2b3138]">Email Address</span>
            <div className="flex h-[62px] items-center gap-3 rounded-[18px] border border-[#ececed] bg-white px-5 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
              <Mail size={20} className="text-[#c3c8d2]" />
              <input
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                placeholder="name@institution.edu"
                className="h-full w-full border-0 bg-transparent font-label text-[16px] text-[#6f7787] outline-none"
              />
            </div>
          </label>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-[14px] font-semibold uppercase tracking-[0.08em] text-[#2b3138]">Password</span>
              <button type="button" className="font-label text-[14px] font-semibold text-secondary">
                Forgot Password?
              </button>
            </div>
            <div className="flex h-[62px] items-center gap-3 rounded-[18px] border border-[#ececed] bg-white px-5 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
              <Lock size={20} className="text-[#c3c8d2]" />
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                placeholder="Enter your password"
                className="h-full w-full border-0 bg-transparent font-label text-[16px] text-[#6f7787] outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 text-[15px] text-[#404854]">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => setForm((current) => ({ ...current, remember: event.target.checked }))}
              className="h-5 w-5 rounded-md border-[#d9dde4] text-primary focus:ring-primary"
            />
            Remember me for 30 days
          </label>

          <Button
            className="h-[60px] w-full rounded-[16px] text-[18px] shadow-[0_10px_24px_rgba(15,39,68,0.18)]"
            icon={ArrowRight}
            onClick={() => navigate("/dashboard")}
          >
            Login
          </Button>
        </div>

        <div className="border-t border-[#e2e5e8]" />

        <p className="text-center text-[16px] text-[#353f4d]">
          New researcher?{" "}
          <Link to="/register" className="font-semibold text-primary underline decoration-[#efc15a] decoration-2 underline-offset-4">
            Register for an account
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}
