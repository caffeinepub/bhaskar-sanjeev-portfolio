import { Outlet } from '@tanstack/react-router';
import Navbar from './Navbar';
import Footer from './Footer';
import PageTransition from './PageTransition';
import { Toaster } from '@/components/ui/sonner';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="relative">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
