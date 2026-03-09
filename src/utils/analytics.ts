declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

type EventCategory = "engagement" | "navigation" | "conversion" | "page";

export const trackEvent = (
  action: string,
  category: EventCategory,
  label: string
) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
    });
  }
};