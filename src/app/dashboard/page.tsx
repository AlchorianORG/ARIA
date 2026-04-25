'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { logoutUser } from '@/lib/api/auth'; // adjust path if needed

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);

      await logoutUser();

      // Optional: clear any client state (localStorage, cookies if used)
      // localStorage.removeItem("token");

      // Redirect to login
      router.push('/login');
    } catch (err) {
      // already handled in API
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Dashboard Page</h1>

      <Button onClick={handleLogout} disabled={loading}>
        {loading ? 'Logging out...' : 'Logout'}
      </Button>
    </div>
  );
};

export default Page;