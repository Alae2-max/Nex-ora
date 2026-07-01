import { AppLayout } from "@/components/layout/AppLayout";

export default function GenericPage({ title }: { title: string }) {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-12 px-4 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
          <span className="font-display text-2xl">✦</span>
        </div>
        <h1 className="font-display text-4xl font-bold mb-4">{title}</h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
          This is a simulated page for the {title} view. In a full production build, this would contain fully interactive components and real data connections.
        </p>
        <div className="p-8 rounded-3xl bg-card border border-border/50 border-dashed backdrop-blur-sm">
          <p className="text-sm font-mono text-muted-foreground">
            // TODO: Implement {title.toLowerCase().replace(" ", "-")} module
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
