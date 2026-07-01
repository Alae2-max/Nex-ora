import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { MobileNav } from "./MobileNav";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden relative flex flex-col pb-16 md:pb-0">
        <TopBar />
        <div className="max-w-screen-xl mx-auto w-full flex-1">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
