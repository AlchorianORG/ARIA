'use client'
import { useState } from 'react';
import { Button } from './ui/button';
import { ArrowRight } from "lucide-react";
import { Waitlist } from '@/lib/api/ats';
import { trackEvent } from '@/utils/analytics';

const WaitListSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleJoin = async () => {
    if (!email) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Enter a valid email");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // Track click attempt
      trackEvent("waitlist_click", "conversion", "early_access");

      await Waitlist(email);

      // Track successful signup
      trackEvent("waitlist_success", "conversion", "early_access");

      setMessage("Successfully joined!");
      setEmail("");
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 max-w-md">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-4 py-2 rounded-lg bg-neutral-900/60 border border-neutral-700 focus:outline-none focus:border-blue-500 text-white placeholder:text-neutral-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          onClick={handleJoin}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white group"
        >
          {loading ? "Joining..." : "Join Early Access"}
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      {message && (
        <p className="mt-4 text-sm text-neutral-400">
          {message}
        </p>
      )}
    </>
  );
};

export default WaitListSection;