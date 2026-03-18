import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full flex items-center justify-center relative z-10">
      <div className="text-center p-8 bg-black/60 backdrop-blur-xl border border-primary/50 rounded-2xl box-neon-pink max-w-md w-full">
        <AlertCircle className="h-16 w-16 text-primary mx-auto mb-6" />
        <h1 className="text-6xl font-display text-white mb-2">404</h1>
        <h2 className="text-2xl font-display text-neon-cyan mb-6 tracking-widest">BOGUS PAGE!</h2>
        <p className="text-muted-foreground mb-8">
          Like, totally wrong turn. The page you're looking for has vanished into the past.
        </p>
        <Link href="/">
          <Button size="lg" className="w-full">
            Back to the Party
          </Button>
        </Link>
      </div>
    </div>
  );
}
