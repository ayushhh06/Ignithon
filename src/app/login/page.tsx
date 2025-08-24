import Link from 'next/link';
import LoginForm from "@/components/auth/login-form";
import Logo from "@/components/logo";
import { Button } from '@/components/ui/button';
import ParticleBackground from '@/components/auth/particle-background';

export default function LoginPage({ searchParams }: { searchParams: { name?: string }}) {
  const name = searchParams.name;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-800">
      <ParticleBackground />
      <div className="relative z-10 w-full max-w-md bg-slate-800 text-gray-200 p-8 rounded-2xl shadow-2xl text-center border border-slate-700">
        <Link href="/" className="flex items-center justify-center space-x-2 text-sky-400 mb-6">
          <Logo className="mr-3 h-9 w-9" />
          <span className="text-2xl font-bold">EduConnect</span>
        </Link>
        {name ? (
          <>
            <h1 className="text-3xl font-bold text-white mb-2 animate-fade-in-down">
                Hello there, {name}!
            </h1>
            <p className="text-slate-400 mb-8">
                What is your current grade?
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome!
            </h1>
            <p className="text-slate-400 mb-8">
              Let's get your learning path set up.
            </p>
          </>
        )}
        
        <LoginForm prefilledName={name} />

        <div className="mt-6 text-center text-sm text-slate-400">
            <p>
                New here?{' '}
                <Button variant="link" asChild className="p-0 text-sky-400 hover:text-sky-300">
                    <Link href="/signup">Create an account</Link>
                </Button>
            </p>
            <Button variant="link" asChild className="text-sky-400 hover:text-sky-300">
                <Link href="/">Back to Main Page</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
