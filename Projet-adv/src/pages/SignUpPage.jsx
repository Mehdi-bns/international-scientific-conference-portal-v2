import { Building2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthSplitLayout from "../components/layout/AuthSplitLayout";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

const mockData = {
  name: "Amina Belhadj",
  email: "amina.belhadj@usthb.dz",
};

export default function SignUpPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: mockData.name,
    email: mockData.email,
    password: "",
    confirmPassword: "",
    accept: true,
  });

  return (
    <AuthSplitLayout
      aside={
        <div className="flex h-full flex-col justify-between bg-[linear-gradient(180deg,#0a2340_0%,#112d4d_100%)] px-10 py-10 text-white xl:px-14 xl:py-12">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffc85d] text-primary shadow-lg shadow-black/10">
                <Building2 size={20} />
              </div>
              <div className="font-headline text-[24px] font-extrabold tracking-tight text-white xl:text-[28px]">ISCP 2026</div>
            </div>
            <p className="mt-10 font-label text-[12px] font-semibold uppercase tracking-[0.22em] text-[#ffc85d]">Registration Portal</p>
            <h1 className="mt-5 font-headline text-[58px] font-extrabold tracking-[-0.05em] xl:text-[68px]">ISCP 2026</h1>
            <div className="mt-5 h-1 w-24 rounded-full bg-accent" />
            <p className="mt-8 max-w-lg text-[16px] leading-8 text-white/75 xl:text-[18px] xl:leading-9">
              Join Algeria's 2026 scientific conference community. Secure your place at the International Scientific Conference Portal.
            </p>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/6 p-5 xl:p-6">
            <p className="font-headline text-[24px] font-bold xl:text-[28px]">One account for all conference activities</p>
            <p className="mt-2 text-[15px] leading-7 text-white/70">
              Manage submissions, registrations, and networking in a unified ecosystem.
            </p>
          </div>

          <p className="text-xs uppercase tracking-[0.2em] text-white/40">(c) 2026 International Scientific Conference Portal</p>
        </div>
      }
    >
      <div className="w-full max-w-[460px] space-y-7">
        <div>
          <h2 className="font-headline text-[40px] font-extrabold tracking-[-0.04em] text-[#0b1931] xl:text-[46px]">Create Account</h2>
          <p className="mt-2 text-[17px] text-[#424b57] xl:text-[18px]">Enter your details to begin your academic journey.</p>
        </div>

        <div className="space-y-4">
          <Input
            label="Full Name"
            className="h-[62px] rounded-[18px] px-5 text-[16px]"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
          <Input
            label="Email Address"
            className="h-[62px] rounded-[18px] px-5 text-[16px]"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Password"
              type="password"
              className="h-[62px] rounded-[18px] px-5 text-[16px]"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
            <Input
              label="Confirm Password"
              type="password"
              className="h-[62px] rounded-[18px] px-5 text-[16px]"
              value={form.confirmPassword}
              onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))}
            />
          </div>

          <label className="flex items-start gap-3 text-[14px] leading-6 text-[#404854]">
            <input
              type="checkbox"
              checked={form.accept}
              onChange={(event) => setForm((current) => ({ ...current, accept: event.target.checked }))}
              className="mt-1 h-5 w-5 rounded-md border-[#d9dde4] text-primary focus:ring-primary"
            />
            <span>
              I agree to the <span className="font-semibold text-primary">Terms of Service</span> and <span className="font-semibold text-primary">Privacy Policy</span>.
            </span>
          </label>

          <Button
            className="h-[60px] w-full rounded-[16px] text-[18px] shadow-[0_10px_24px_rgba(15,39,68,0.18)]"
            onClick={() => navigate("/dashboard")}
          >
            Create Account
          </Button>
        </div>

        <div className="flex items-center gap-4 text-[#a0a6af]">
          <div className="h-px flex-1 bg-[#e2e5e8]" />
          <p className="font-label text-[12px] uppercase tracking-[0.24em]">Already Registered?</p>
          <div className="h-px flex-1 bg-[#e2e5e8]" />
        </div>

        <p className="text-center text-[16px] text-[#353f4d]">
          <Link to="/login" className="font-semibold text-primary">
            Sign In to Portal
          </Link>
        </p>

        <div className="rounded-[20px] bg-[#f2f3f4] px-6 py-5 text-center text-[15px] italic text-[#6c7381]">
          "The pursuit of knowledge is a collaborative journey."
        </div>
      </div>
    </AuthSplitLayout>
  );
}
