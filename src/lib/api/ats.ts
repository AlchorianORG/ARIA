import api from "@/lib/axios";
import { showError, showSuccess } from "@/lib/toast";
import { RESUME_EVALUATION_API, WAITLIST_API } from "@/utils/Api";
import { ApiErrorResponse } from "./type";


export const Waitlist = async (email: string) => {
  try {
    const res = await api.post(WAITLIST_API, { email }); // FIXED

    showSuccess(res.data.message);
    return res.data;
  } catch (err) {
    
    const message =
    (
      err as {
        response?: { data?: ApiErrorResponse };
        message?: string;
      }
    )?.response?.data?.message ??
    (err as Error)?.message ??
    "Waitlist request failed";
    
    showError(message);
    throw new Error(message);
  }
};

export const analyze = async (rawJD: string, resumeFile: File) => {
  try {
    const formData = new FormData();
    formData.append("rawJD", rawJD);
    formData.append("resume", resumeFile);

    const res = await api.post(RESUME_EVALUATION_API, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  } catch (err: unknown) {
    console.error(err);
    const message =
      (
        err as {
          response?: { data?: ApiErrorResponse };
          message?: string;
        }
      )?.response?.data?.message ??
      (err as Error)?.message ??
      "ATS evaluation failed";

    throw new Error(message);
  }
};
