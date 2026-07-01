import { AppLayout } from "@/components/layout/AppLayout";

export default function Help() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-12 px-4">
        <h1 className="font-display text-4xl font-bold mb-4">Help Center</h1>
        <p className="text-muted-foreground mb-8">How can we assist you today?</p>

        <div className="space-y-4">
          {[
            "How do I reset my password?",
            "What is the verification process?",
            "How can I monetize my content?",
            "How do I delete my account?"
          ].map((q, i) => (
            <div key={i} className="p-6 rounded-2xl bg-card border border-border/50 cursor-pointer hover:border-primary/50 transition">
              <h3 className="font-bold mb-2">{q}</h3>
              <p className="text-sm text-muted-foreground">Find detailed step-by-step instructions in our knowledge base regarding this topic.</p>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
