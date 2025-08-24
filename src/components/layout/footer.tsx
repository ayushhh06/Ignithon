'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export default function Footer() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleReset = () => {
    localStorage.clear();
    router.push('/');
    // A full reload might be better to ensure all state is cleared
    window.location.reload(); 
  };

  if (!isClient) {
    return null;
  }

  return (
    <footer className="bg-slate-800 text-white mt-20">
      <div className="container mx-auto px-6 py-10">
        <div className="text-center border-t border-slate-700 pt-6 text-slate-500">
          <p>&copy; {new Date().getFullYear()} EduPath. All Rights Reserved.</p>
          <p className="text-xs mt-2">
            Need to change student?{' '}
            <Button
              variant="link"
              className="text-blue-400 hover:underline p-0 h-auto"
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
