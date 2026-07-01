import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/data/mockData";
import { Camera } from "lucide-react";

export default function EditProfile() {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="font-display text-3xl font-bold mb-8">Edit Profile</h1>

        <div className="bg-card rounded-3xl p-6 md:p-8 border border-border/50">
          <div className="flex flex-col items-center mb-8">
            <div className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background ring-2 ring-primary/20">
                <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover group-hover:opacity-50 transition" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-white">
                <Camera className="w-8 h-8" />
              </div>
            </div>
            <button className="text-sm font-medium text-primary mt-4 hover:underline">Change Profile Photo</button>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input defaultValue={currentUser.name} className="bg-background border-border/50" />
              </div>
              <div className="space-y-2">
                <Label>Username</Label>
                <Input defaultValue={currentUser.username} className="bg-background border-border/50" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Bio</Label>
              <textarea 
                defaultValue={currentUser.bio} 
                className="w-full bg-background border border-border/50 rounded-xl p-3 min-h-[100px] text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-2">
              <Label>Links</Label>
              <Input placeholder="https://" defaultValue="aura.co/user" className="bg-background border-border/50" />
            </div>

            <div className="pt-6 border-t border-border/40 flex justify-end gap-4">
              <Button variant="outline" className="rounded-full px-6">Cancel</Button>
              <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground">Save Changes</Button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
