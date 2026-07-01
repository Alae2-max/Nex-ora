import { AppLayout } from "@/components/layout/AppLayout";

export default function Privacy() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-12 px-4">
        <h1 className="font-display text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground">
          <p>Last updated: October 2024</p>
          
          <h2 className="text-foreground font-display mt-8 mb-4">1. Introduction</h2>
          <p>At Aura, we take your privacy seriously. This policy describes what personal data we collect and how we use it.</p>
          
          <h2 className="text-foreground font-display mt-8 mb-4">2. Data Collection</h2>
          <p>We collect information you provide directly to us when creating an account, including your name, email, and profile details.</p>
          
          <h2 className="text-foreground font-display mt-8 mb-4">3. Data Usage</h2>
          <p>We use your data to provide, maintain, and improve our services, and to communicate with you about your account.</p>

          <h2 className="text-foreground font-display mt-8 mb-4">4. Data Sharing</h2>
          <p>We do not sell your personal data to third parties. We may share data with service providers who help us operate Aura.</p>
        </div>
      </div>
    </AppLayout>
  );
}
