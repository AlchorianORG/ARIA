'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signupUser } from '@/lib/api/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';


const SignupWithEmail = () => {
    const router = useRouter();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            setLoading(true);

            await signupUser({
                name,
                email,
                password,
            });

            router.push(`/verify-email?email=${encodeURIComponent(email)}`);
        } catch (err) {
            // already handled in API
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSignup} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-neutral-300">
                        Email
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-blue-500/20"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password" className="text-neutral-300">
                        Password
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-blue-500/20"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-neutral-300">
                        Confirm Password
                    </Label>
                    <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-blue-500/20"
                        required
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                >
                    Sign Up
                </Button>
            </form>
        </div>
    )
}

export default SignupWithEmail