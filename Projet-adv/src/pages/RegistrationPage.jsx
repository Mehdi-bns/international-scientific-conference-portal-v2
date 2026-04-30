import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { useState } from "react";
import PublicFooter from "../components/layout/PublicFooter";
import PublicHeader from "../components/layout/PublicHeader";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";

const mockData = {
  plans: [
    { title: "Standard", price: "35,000 DZD", features: ["Full access", "Workshops", "Poster entry"] },
    { title: "Student", price: "12,000 DZD", features: ["Full access", "Sessions", "Mentor forum"] },
    { title: "Corporate", price: "60,000 DZD", features: ["Full access", "Networking", "Priority entry"] },
  ],
};

export default function RegistrationPage() {
  const [form, setForm] = useState({
    firstName: "Amina",
    lastName: "Belhadj",
    email: "amina.belhadj@usthb.dz",
    affiliation: "University of Science and Technology Houari Boumediene",
    country: "Algeria",
    ticket: "Student",
    agree: true,
  });

  return (
    <div className="page-shell">
      <PublicHeader ctaLabel="Sign In" ctaTo="/login" showBackButton />
      <main className="content-wrap py-10">
        <div className="max-w-3xl">
          <p className="eyebrow">Conference Registration</p>
          <h1 className="mt-3 font-headline text-5xl font-extrabold">
            Join the Global <span className="text-[#d48f00]">Scientific Dialogue.</span>
          </h1>
          <p className="mt-4 text-lg leading-8 text-soft">
            Complete your registration for the 2026 International Scientific Conference Portal in Algiers. Secure your place among Algerian researchers, professors, and innovators.
          </p>
        </div>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <Card className="overflow-hidden p-0">
            <div className="bg-primary p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-label text-xs uppercase tracking-[0.22em] text-white/60">Registration Portal</p>
                  <h2 className="mt-2 font-headline text-3xl font-extrabold">Delegate Enrollment</h2>
                </div>
                <Badge tone="gray" className="bg-white/10 text-white">
                  Secure registration mode
                </Badge>
              </div>
            </div>
            <div className="space-y-8 p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Sparkles size={18} />
                  </div>
                  <h3 className="font-headline text-xl font-bold">Personal Information</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input label="First Name" value={form.firstName} onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))} />
                  <Input label="Last Name" value={form.lastName} onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))} />
                  <Input label="Email Address" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
                  <Select label="Academic Title">
                    <option>Professor</option>
                    <option>Doctor</option>
                    <option>Researcher</option>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <ShieldCheck size={18} />
                  </div>
                  <h3 className="font-headline text-xl font-bold">Institutional Affiliation</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    label="Institution / Affiliation"
                    className="md:col-span-2"
                    value={form.affiliation}
                    onChange={(event) => setForm((current) => ({ ...current, affiliation: event.target.value }))}
                  />
                  <Input label="Department" value="Computer Science" />
                  <Input label="Country" value={form.country} onChange={(event) => setForm((current) => ({ ...current, country: event.target.value }))} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-[#9e6c00]">
                    <Wallet size={18} />
                  </div>
                  <h3 className="font-headline text-xl font-bold">Registration Type</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {mockData.plans.map((plan) => (
                    <button
                      key={plan.title}
                      onClick={() => setForm((current) => ({ ...current, ticket: plan.title }))}
                      className={`rounded-[22px] border p-5 text-left transition ${
                        form.ticket === plan.title ? "border-primary bg-primary text-white" : "border-line bg-white"
                      }`}
                    >
                      <p className="font-headline text-xl font-bold">{plan.title}</p>
                      <p className="mt-3 text-3xl font-extrabold">{plan.price}</p>
                      <ul className={`mt-4 space-y-2 text-sm ${form.ticket === plan.title ? "text-white/75" : "text-soft"}`}>
                        {plan.features.map((feature) => (
                          <li key={feature}>• {feature}</li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t pt-6 md:flex-row md:items-center md:justify-between">
                <label className="flex items-start gap-3 text-sm text-soft">
                  <input
                    type="checkbox"
                    checked={form.agree}
                    onChange={(event) => setForm((current) => ({ ...current, agree: event.target.checked }))}
                    className="mt-1"
                  />
                  I agree to the Conference Terms & Conditions and confirm my eligibility for the selected registration type.
                </label>
                <Link to="/action/payment">
                  <Button>Proceed to Payment</Button>
                </Link>
              </div>
            </div>
          </Card>

          <div className="space-y-5">
            <Card className="bg-primary p-6 text-white">
              <h3 className="font-headline text-2xl font-extrabold">Registration Summary</h3>
              <div className="mt-6 space-y-3 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>Selected Plan</span>
                  <span>{form.ticket}</span>
                </div>
                <div className="flex justify-between">
                  <span>Conference Access</span>
                  <span>Full</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Status</span>
                  <span>Pending</span>
                </div>
              </div>
            </Card>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Card className="p-5">
                <h4 className="font-headline text-lg font-bold">Secure Payment</h4>
                <p className="mt-2 text-sm text-soft">PCI-ready checkout and tax-ready invoicing.</p>
              </Card>
              <Card className="p-5">
                <h4 className="font-headline text-lg font-bold">Conference Support</h4>
                <p className="mt-2 text-sm text-soft">Need visa support or help with sponsorship documentation?</p>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
