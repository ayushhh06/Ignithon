'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function SignUpPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('error');
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');

    if (password !== confirmPassword) {
      setMessageType('error');
      setMessage('Passwords do not match. Please try again.');
      return;
    }

    if (password.length < 8) {
      setMessageType('error');
      setMessage('Password must be at least 8 characters long.');
      return;
    }

    setMessageType('success');
    const firstName = fullName.split(' ')[0];
    setMessage(`Account created successfully! Welcome, ${firstName}.`);

    setTimeout(() => {
      router.push(`/login?name=${encodeURIComponent(firstName)}`);
    }, 2000);
  };

  return (
    <>
      <style jsx global>{`
        .creative-background {
          background-color: #172554;
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232a4365' fill-opacity='0.1'%3E%3Cpath d='M36 34.782v-1.157c0-2.434-1.97-4.404-4.404-4.404H27.5a.5.5 0 00-.5.5v12a.5.5 0 00.5.5h4.096C34.03 42.222 36 40.252 36 37.818v-3.036zM31.096 36.72h-1.594v-3.468h1.594V36.72z'/%3E%3Cpath d='M24 34.782v-1.157c0-2.434-1.97-4.404-4.404-4.404H15.5a.5.5 0 00-.5.5v12a.5.5 0 00.5.5h4.096C22.03 42.222 24 40.252 24 37.818v-3.036zM19.096 36.72h-1.594v-3.468h1.594V36.72z'/%3E%3Cpath d='M48 34.782v-1.157c0-2.434-1.97-4.404-4.404-4.404H39.5a.5.5 0 00-.5.5v12a.5.5 0 00.5.5h4.096C46.03 42.222 48 40.252 48 37.818v-3.036zM43.096 36.72h-1.594v-3.468h1.594V36.72z'/%3E%3Cpath d='M12 34.782v-1.157c0-2.434-1.97-4.404-4.404-4.404H3.5a.5.5 0 00-.5.5v12a.5.5 0 00.5.5h4.096C10.03 42.222 12 40.252 12 37.818v-3.036zM7.096 36.72H5.502v-3.468h1.594V36.72z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
      `}</style>
      <div className="creative-background flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8 transform transition-transform duration-300 hover:scale-105">
          <div className="text-center mb-6">
            <Link href="/" className="flex items-center justify-center space-x-2 text-primary no-underline">
              <Logo className="w-9 h-9" />
              <span className="text-2xl font-bold text-foreground">EduConnect</span>
            </Link>
            <p className="text-muted-foreground mt-2">Create your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="fullname">Full Name</Label>
              <Input
                type="text"
                id="fullname"
                name="fullname"
                required
                placeholder="Your Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                type="email"
                id="email"
                name="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                type="password"
                id="password"
                name="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                type="password"
                id="confirm-password"
                name="confirm-password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>

          {message && (
            <div
              className={`mt-4 text-center text-sm font-medium ${
                messageType === 'success' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {message}
            </div>
          )}

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
