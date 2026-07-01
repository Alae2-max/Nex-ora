import { AppLayout } from "@/components/layout/AppLayout";

export default function About() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-12 px-4">
        <h1 className="font-display text-4xl font-bold mb-8 text-center">About Aura</h1>
        
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p className="text-xl leading-relaxed text-muted-foreground mb-8 text-center">
            Aura is a premium space for creators, communities, and cultural discovery. We believe social media should be beautiful, intentional, and empowering.
          </p>

          <div className="aspect-video bg-muted rounded-3xl overflow-hidden mb-12 border border-border/50">
            <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop" alt="Aura Office" className="w-full h-full object-cover" />
          </div>

          <h2 className="font-display text-2xl font-bold mb-4">Our Mission</h2>
          <p className="mb-8">
            To build the aesthetic infrastructure for the next generation of creators. We provide the tools, the space, and the culture for true expression without the noise of traditional social platforms.
          </p>

          <h2 className="font-display text-2xl font-bold mb-4">The Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-muted mb-3 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="Team member" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-sm">Creator {i}</h4>
                <p className="text-xs text-muted-foreground">Founder</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
