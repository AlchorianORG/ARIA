'use client';

import { useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { showError } from '@/lib/toast';
import { verifyEmail } from '@/lib/api/auth'; // centralized API function

const VerifyEmailPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const verifiedRef = useRef(false);

  useEffect(() => {
    if (verifiedRef.current) return; // prevent double call in dev
    verifiedRef.current = true;

    if (!token) {
      showError('Invalid verification link');
      return;
    }

    // Use centralized API function
    verifyEmail(token, () => {
      router.replace('/dashboard'); // redirect after success
    });
  }, [token, router]);

  return (
    <div className="flex h-screen items-center justify-center text-white">
      <p className="text-sm text-neutral-400">
        Verifying your email…
      </p>
    </div>
  );
};

export default VerifyEmailPage;
