import { TopNav } from "@/components/layout/top-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto w-[1440px] px-10 pb-10 pt-8">{children}</main>
    </div>
  );
}
