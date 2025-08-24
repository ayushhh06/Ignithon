
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useToast } from '@/hooks/use-toast';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    const loggedInStatus = localStorage.getItem('educonnect_isLoggedIn') === 'true';
    setIsLoggedIn(loggedInStatus);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    router.push('/');
    window.location.reload();
  };
  
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href && href.startsWith('#')) {
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
  };
  
  const handleTutorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === '/') {
      const href = e.currentTarget.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    toast({
        title: 'Feature Not Available',
        description: 'The "Become a Tutor" feature is not yet implemented.',
        variant: 'destructive',
    });
  }

  if (!isClient) {
    return null;
  }

  if (pathname === '/') {
    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-bold text-blue-500">
                    <Logo className="inline-block mr-2 -mt-1 h-7 w-7" />
                    EduConnect
                </a>
                <div className="hidden md:flex space-x-6 items-center">
                    <a href="#how-it-works" onClick={handleSmoothScroll} className="text-slate-600 hover:text-blue-500 transition duration-300">How It Works</a>
                    <a href="#resources" onClick={handleSmoothScroll} className="text-slate-600 hover:text-blue-500 transition duration-300">Resources</a>
                    <a href="#join" onClick={handleTutorClick} className="text-slate-600 hover:text-blue-500 transition duration-300">Become a Tutor</a>
                    <Button onClick={() => router.push('/login')}>Log In</Button>
                </div>
                <div className="md:hidden">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="right">
                      <SheetHeader>
                        <a href="#" className="flex items-center gap-2 text-xl font-bold text-primary-foreground mb-4">
                          <Logo className="h-6 w-6 text-primary" />
                          <span className='text-foreground'>EduConnect</span>
                        </a>
                      </SheetHeader>
                      <div className="flex flex-col space-y-4">
                        <a href="#how-it-works" onClick={handleSmoothScroll} className="text-muted-foreground hover:text-foreground">How It Works</a>
                        <a href="#resources" onClick={handleSmoothScroll} className="text-muted-foreground hover:text-foreground">Resources</a>
                        <a href="#join" onClick={handleTutorClick} className="text-muted-foreground hover:text-foreground">Become a Tutor</a>
                        <Button onClick={() => router.push('/login')} className="w-full">Log In</Button>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
            </nav>
        </header>
    );
  }

  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href={isLoggedIn ? "/roadmap" : "/"} className="flex items-center gap-2 text-2xl font-bold text-primary-foreground">
          <Logo className="h-7 w-7 text-primary" />
          <span className='text-foreground'>EduConnect</span>
        </Link>
        
        <div className="hidden md:flex space-x-6 items-center">
          {isLoggedIn ? (
            <>
              <Link href="/roadmap" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Roadmap
              </Link>
              <Link href="/resources" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Resources
              </Link>
              <Button onClick={handleLogout} variant="destructive" size="sm">
                Log Out
              </Button>
            </>
          ) : (
             <Button asChild>
                <Link href="/login">Log In</Link>
            </Button>
          )}
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <Link href={isLoggedIn ? "/roadmap" : "/"} className="flex items-center gap-2 text-xl font-bold text-primary-foreground mb-4">
                  <Logo className="h-6 w-6 text-primary" />
                  <span className='text-foreground'>EduConnect</span>
                </Link>
              </SheetHeader>
              <div className="flex flex-col space-y-4">
                {isLoggedIn ? (
                  <>
                    <Link href="/roadmap" className="text-muted-foreground hover:text-foreground">
                      Roadmap
                    </Link>
                    <Link href="/resources" className="text-muted-foreground hover:text-foreground">
                      Resources
                    </Link>
                    <Button onClick={handleLogout} variant="destructive">
                      Log Out
                    </Button>
                  </>
                ) : (
                  <Button asChild>
                    <Link href="/login">Log In</Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
