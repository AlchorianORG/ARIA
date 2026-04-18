'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { logoutUser } from '@/lib/api/auth'; // centralized functions
import { getCurrentUser } from '@/lib/api/Users';
import { showError,showSuccess } from '@/lib/toast';
interface User {
  id: string;
  name: string;
  email: string;
}

const DashboardPage = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Logout function
  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    router.replace('/login');
  };

  // Load user data
  // useEffect(() => {
  //   let isMounted = true; // avoid state update after redirect

  //   const loadUser = async () => {
  //     try {
  //       const userData = await getCurrentUser(); // centralized
  //       if (!isMounted) return;
  //       setUser(userData);
  //     } catch (err) {
  //       if (!isMounted) return;
  //       console.error(err);
  //       showError('Session expired. Please login again.');
  //       router.replace('/login');
  //     } finally {
  //       if (isMounted) setLoading(false);
  //     }
  //   };

  //   loadUser();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, [router]);


  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-neutral-400">
        Loading dashboard…
      </div>
    );
  }

  return (
    <div className="p-6 text-white h-[200vh]">
      <h1 className="text-2xl font-semibold mb-4">
        Welcome, {user?.name || 'User'}
      </h1>
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;