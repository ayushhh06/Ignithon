import Link from 'next/link';
import LoginForm from "@/components/auth/login-form";
import Logo from "@/components/logo";
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md bg-card p-8 rounded-2xl shadow-2xl text-center">
        <Link href="/" className="flex items-center justify-center text-4xl font-bold text-primary-foreground mb-6">
          <Logo className="mr-3 h-9 w-9 text-primary" />
          <span className="text-foreground">EduConnect</span>
        </Link>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome!
        </h1>
        <p className="text-muted-foreground mb-8">
          Let's get your learning path set up.
        </p>
        <LoginForm />
        <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
                New here?{' '}
                <Button variant="link" asChild className="p-0">
                    <Link href="/signup">Create an account</Link>
                </Button>
            </p>
            <Button variant="link" asChild>
                <Link href="/">Back to Main Page</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
