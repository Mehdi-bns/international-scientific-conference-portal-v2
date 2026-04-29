import BackButton from "../ui/BackButton";

export default function AuthSplitLayout({ aside, children }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1.1fr_0.9fr]">
      <aside className="hidden bg-primary text-white lg:block">{aside}</aside>
      <main className="flex min-h-screen flex-col bg-[#f8f8f7]">
        <div className="flex items-center gap-4 px-6 py-5 lg:px-8">
          <BackButton />
          <div className="font-headline text-base font-extrabold tracking-tight text-primary">ISCP 2024</div>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-8 pt-2 lg:px-10 lg:pb-10">
          {children}
        </div>
      </main>
    </div>
  );
}
