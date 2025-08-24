
'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleReset = () => {
    localStorage.clear();
    router.push('/');
    setTimeout(() => window.location.reload(), 50);
  };
  
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  const handleTutorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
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
  
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (pathname === '/') {
      return (
        <footer className="bg-slate-800 text-white">
            <div className="container mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">EduConnect</h3>
                        <p className="text-slate-400">Fostering inclusive and equitable quality education for all.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul>
                            <li className="mb-2"><a href="#how-it-works" onClick={handleSmoothScroll} className="text-slate-400 hover:text-white">How It Works</a></li>
                            <li className="mb-2"><a href="#resources" onClick={handleSmoothScroll} className="text-slate-400 hover:text-white">Resources</a></li>
                            <li className="mb-2"><a href="#join" onClick={handleTutorClick} className="text-slate-400 hover:text-white">For Tutors</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul>
                            <li className="mb-2"><a href="#" className="text-slate-400 hover:text-white">Privacy Policy</a></li>
                            <li className="mb-2"><a href="#" className="text-slate-400 hover:text-white">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">SDG 4: Quality Education</h4>
                         <p className="text-slate-400">This project is inspired by the UN's Sustainable Development Goals.</p>
                    </div>
                </div>
                <div className="border-t border-slate-700 mt-8 pt-6 text-center text-slate-500">
                    <p>&copy; {new Date().getFullYear()} EduConnect. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
      )
  }
  
  if (isAuthPage) {
    return null; // Don't show footer on login or signup pages
  }

  return (
    <footer className="bg-background border-t mt-auto">
      <div className="container mx-auto px-6 py-6">
        <div className="text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EduConnect. All Rights Reserved.</p>
          <p className="text-xs mt-2">
            Need to change student?{' '}
            <Button
              variant="link"
              className="text-primary hover:underline p-0 h-auto"
              onClick={handleReset}
            >
              Reset & Log Out
            </Button>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
