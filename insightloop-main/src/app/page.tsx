import { FeedbackForm } from "@/components/feedback-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 relative">
      <div className="absolute top-4 left-4">
        <Button asChild variant="ghost" className="rounded-lg">
          <Link href="/login">
            <LogIn className="mr-2 h-4 w-4" />
            Admin Login
          </Link>
        </Button>
      </div>
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-2xl bg-card/60 backdrop-blur-lg border-white/20 shadow-xl rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary font-headline">
            InsightLoop
          </CardTitle>
          <CardDescription>
            We value your feedback! Please share your experience with us.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FeedbackForm />
          <div className="mt-6 text-center text-sm">
            <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
              Admin? Sign in to view Dashboard &rarr;
            </Link>
          </div>
        </CardContent>
      </Card>
       <div className="absolute bottom-4 text-center text-sm text-muted-foreground">
          Made by Kaamran Ahsan H
      </div>
    </main>
  );
}
