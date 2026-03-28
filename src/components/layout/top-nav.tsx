import Link from "next/link";

const navItems = [
  { href: "/tasks", label: "任务看板" },
  { href: "/admin", label: "管理配置" },
];

export function TopNav() {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-18 w-[1440px] items-center justify-between px-10">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-blue-700">
            Fixed Template Demo
          </p>
          <h1 className="text-lg font-semibold text-slate-900">
            固定模板单据智能校验识别演示系统
          </h1>
        </div>
        <nav className="flex items-center gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
