import { AppLayout } from "@/components/layout/AppLayout";
import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function Settings() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check initial state
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleDark = (checked: boolean) => {
    setIsDark(checked);
    if (checked) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-8 px-4">
        <h1 className="font-display text-3xl font-bold mb-8">Settings</h1>
        
        <div className="space-y-8">
          <section className="bg-card rounded-3xl p-6 border border-border/50">
            <h2 className="text-xl font-bold mb-4 font-display">Appearance</h2>
            <div className="flex items-center justify-between py-2">
              <div>
                <Label className="text-base font-medium block">Dark Mode</Label>
                <span className="text-sm text-muted-foreground">Switch between light and dark themes</span>
              </div>
              <Switch checked={isDark} onCheckedChange={toggleDark} />
            </div>
          </section>

          <section className="bg-card rounded-3xl p-6 border border-border/50">
            <h2 className="text-xl font-bold mb-4 font-display">Notifications</h2>
            <div className="space-y-4">
              {[
                "Push Notifications",
                "Email Updates",
                "New Followers",
                "Direct Messages",
                "Mentions"
              ].map(item => (
                <div key={item} className="flex items-center justify-between py-2 border-b border-border/40 last:border-0">
                  <Label className="text-base font-medium">{item}</Label>
                  <Switch defaultChecked />
                </div>
              ))}
            </div>
          </section>

          <section className="bg-card rounded-3xl p-6 border border-border/50">
            <h2 className="text-xl font-bold mb-4 font-display text-destructive">Danger Zone</h2>
            <button className="text-destructive font-medium hover:underline">Log out of all devices</button>
            <br />
            <button className="text-destructive font-medium hover:underline mt-4">Delete Account</button>
          </section>
        </div>
      </div>
    </AppLayout>
  );
}
