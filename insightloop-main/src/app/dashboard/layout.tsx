"use client";
import { AuthProvider, useAuth } from '@/components/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect, useState, ReactNode } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, Loader2, ShieldX } from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [lastSync, setLastSync] = useState(new Date());

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);
  
  useEffect(() => {
    const timer = setInterval(() => setLastSync(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
       <div className="flex h-screen flex-col items-center justify-center bg-background text-center p-4">
        <ShieldX className="h-16 w-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-4">You must be logged in to view this page.</p>
        <Button onClick={() => router.push('/login')}>Go to Login</Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <aside className="hidden w-64 flex-col border-r bg-background sm:flex">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            <span className="font-headline">InsightLoop</span>
          </Link>
        </div>
        <nav className="flex flex-col gap-1 py-4 px-4 text-sm font-medium">
           <Button variant="secondary" className="w-full justify-start rounded-lg">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
           </Button>
           <Button variant="ghost" className="w-full justify-start rounded-lg" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
        </nav>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
           <div className="text-sm text-muted-foreground">
             Last sync: {lastSync.toLocaleTimeString()}
           </div>
           <ThemeToggle />
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
        <footer className="p-4 text-center text-sm text-muted-foreground">
          Made by Kaamran Ahsan H
        </footer>
      </div>
    </div>
  );
}

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthProvider>
  );
}
