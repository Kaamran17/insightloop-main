import { LoginForm } from "@/components/login-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center p-4 relative">
       <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
      <Card className="w-full max-w-sm bg-card/60 backdrop-blur-lg border-white/20 shadow-xl rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary font-headline">
            Admin Login
          </CardTitle>
          <CardDescription>
            Sign in to access the InsightLoop dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <div className="mt-4 text-center text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              &larr; Back to Feedback Form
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
