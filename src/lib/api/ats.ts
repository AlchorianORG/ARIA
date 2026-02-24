import api from "@/lib/axios";
import { showError, showSuccess } from "@/lib/toast";

export const analyze = async (rawJD: string, resumeFile: File) => {
  try {
    const formData = new FormData();
    formData.append("rawJD", rawJD);
    formData.append("resume", resumeFile);

    const res = await api.post(
      "http://localhost:5000/api/aria/ats/analyze",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return res.data;
  } catch (err) {
    console.error(err);
    throw new Error(
      err?.response?.data?.message || err?.message || "ATS evaluation failed",
    );
  }
};
