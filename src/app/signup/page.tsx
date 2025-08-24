'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import ParticleBackground from '@/components/auth/particle-background';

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
      <div className="bg-slate-800 flex items-center justify-center min-h-screen p-4">
        <ParticleBackground />
        <div className="relative z-10 w-full max-w-sm bg-slate-800 text-gray-200 rounded-2xl shadow-2xl p-8 border border-slate-700">
          <div className="text-center mb-6">
            <Link href="/" className="flex items-center justify-center space-x-2 text-sky-400 no-underline">
              <Logo className="w-9 h-9" />
              <span className="text-2xl font-bold">EduConnect</span>
            </Link>
            <p className="text-slate-400 mt-2">Create your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="fullname" className="text-slate-300">Full Name</Label>
              <Input
                type="text"
                id="fullname"
                name="fullname"
                required
                placeholder="Your Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 bg-slate-700 border-slate-600 text-white focus:ring-sky-500"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-slate-300">Email Address</Label>
              <Input
                type="email"
                id="email"
                name="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 bg-slate-700 border-slate-600 text-white focus:ring-sky-500"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-slate-300">Password</Label>
              <Input
                type="password"
                id="password"
                name="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 bg-slate-700 border-slate-600 text-white focus:ring-sky-500"
              />
            </div>
            <div>
              <Label htmlFor="confirm-password" className="text-slate-300">Confirm Password</Label>
              <Input
                type="password"
                id="confirm-password"
                name="confirm-password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 bg-slate-700 border-slate-600 text-white focus:ring-sky-500"
              />
            </div>
            <Button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-full">
              Create Account
            </Button>
          </form>

          {message && (
            <div
              className={`mt-4 text-center text-sm font-medium ${
                messageType === 'success' ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {message}
            </div>
          )}

          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-sky-400 hover:text-sky-300 hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
  );
}
