import {   SIGN_UP_API,
  LOGIN_API,
  LOGOUT_API,
  VERIFY_EMAIL_API, } from "@/utils/Api";
import api from '@/lib/axios';
import { showError, showSuccess } from '@/lib/toast';
import { LogIn } from "lucide-react";

// Sign up user
export const signupUser = async (data: { name: string; email: string; password: string }) => {
  try {
    const res = await api.post(SIGN_UP_API, data);
    return res.data;
  } catch (err: any) {
    console.error(err);
    throw new Error(err?.response?.data?.message || err?.message || "Signup failed");
  }
};

// Verify email
export const verifyEmail = async (token: string, onSuccess: () => void) => {
  try {
    await api.get(VERIFY_EMAIL_API, { params: { token } });
    showSuccess("Email verified successfully");
    onSuccess();
  } catch (err: any) {
    console.error(err);
    showError(err?.response?.data?.message || err?.message || "Verification failed");
  }
};

// Login user
export const loginUser = async (data: { email: string; password: string }) => {
  try {
    const res = await api.post(LOGIN_API, data);
    return res.data;
  } catch (err: any) {
    console.error(err);
    throw new Error(err?.response?.data?.message || err?.message || "Login failed");
  }
};


// Logout user
export const logoutUser = async () => {
  try {
    const res = await api.post(LOGOUT_API);
    showSuccess(res.data?.message || "Logged out successfully");
    return res.data;
  } catch (err: any) {
    console.error(err);
    showError(err?.response?.data?.message || err?.message || "Logout failed");
  }
};

//Google login
export const googleLogin = async () => {
  console.log("YUP im alive")
}


export function getGoogleIdToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!window.google) {
      reject(new Error('Google API not loaded'))
      return
    }

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      scope: 'email profile',
      callback: (response: any) => {
        if (response?.access_token) {
          // Use the access_token to get idToken via userinfo endpoint
          fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: {
              Authorization: `Bearer ${response.access_token}`,
            },
          })
            .then(res => res.json())
            .then(user => {
              if (!user.sub) return reject(new Error('No Google user id'))
              // The `idToken` backend needs can be the access_token or user JWT depending on your backend
              resolve(response.access_token)
            })
            .catch(err => reject(err))
        } else {
          reject(new Error('No token received from Google'))
        }
      },
    })

    client.requestAccessToken()
  })
}