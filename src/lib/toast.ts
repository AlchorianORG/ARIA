import { toast } from "sonner";

export const showSuccess = (message: string,duration?: number) => {
  toast.success(message,{duration});
};

export const showError = (message: string,duration?: number) => {
  toast.error(message,{duration});
};

export const showInfo = (message: string,duration?: number) => {
  toast(message,{duration});
};
