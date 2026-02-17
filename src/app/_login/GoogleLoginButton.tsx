/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect } from "react";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";
import { GOOGLE_LOGIN_API } from "@/utils/Api";

declare global {
    interface Window {
        google: any;
    }
}

export default function GoogleLoginButton() {
    console.log(
        "Google Client ID:",
        process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
    );
    const { refreshUser } = useAuth();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleGoogleResponse = async (response: any) => {
        try {
            const idToken = response.credential;

            await api.post(
                GOOGLE_LOGIN_API,
                { idToken },
                { withCredentials: true }
            );

            await refreshUser();
        } catch (error) {
            console.error("Google login failed", error);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line prefer-const
        let interval: NodeJS.Timeout;

        const initGoogle = () => {
            if (
                window.google &&
                window.google.accounts &&
                window.google.accounts.id
            ) {
                window.google.accounts.id.initialize({
                    client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
                    callback: handleGoogleResponse,
                    use_fedcm_for_prompt: false,
                });

                clearInterval(interval);
            }
        };

        interval = setInterval(initGoogle, 100);

        return () => clearInterval(interval);
    }, []);

    const handleClick = () => {
        window.google.accounts.id.prompt();
    };

    return (
        <button
            onClick={handleClick}
            className="w-full border rounded-lg py-2 cursor-pointer"
        >
            Continue with Google
        </button>
    );
}
