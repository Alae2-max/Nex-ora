import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Mail, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_100%,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <Link href="/login" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to login
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="font-display font-bold text-2xl tracking-tight">AURA</span>
            </div>
            
            <h2 className="text-3xl font-bold font-display tracking-tight mb-2">Reset Password</h2>
            
            {!submitted ? (
              <>
                <p className="text-muted-foreground mb-8">Enter your email address and we'll send you a link to reset your password.</p>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input id="email" type="email" required placeholder="you@example.com" className="pl-10 bg-white/5 border-white/10" />
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg rounded-xl mt-4">
                    Send Reset Link
                  </Button>
                </form>
              </>
            ) : (
              <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 mx-auto flex items-center justify-center mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">Check your email</h3>
                <p className="text-muted-foreground mb-6">We've sent password reset instructions to your email address.</p>
                <Button variant="outline" className="w-full bg-background border-border/50" onClick={() => setSubmitted(false)}>
                  Try another email
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      <div className="hidden lg:block relative w-0 flex-1">
        <div className="absolute inset-0 bg-zinc-900" />
      </div>
    </div>
  );
}
