import axios from 'axios';
import api from '@/lib/axios';
import { showError, showSuccess } from '@/lib/toast';
import { ME_API } from '@/utils/Api';

export const fetchMe = async (token: string) => {
  const res = await axios.get(
    `${ME_API}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data.data;
};

// Get current logged-in user
export const getCurrentUser = async () => {
  try {
    const res = await api.get(ME_API); // uses centralized axios instance
    return res.data?.data; // assuming backend returns { data: {...} }
  } catch (err: any) {
    console.error(err);
    throw new Error(err?.response?.data?.message || err?.message || 'Failed to load user');
  }
};
