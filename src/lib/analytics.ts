/**
 * Analytics utility functions
 * Tracks user interactions and conversions
 */

// Google Analytics event tracking
interface WindowWithGtag extends Window {
  gtag?: (...args: unknown[]) => void;
}

export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== 'undefined' && (window as WindowWithGtag).gtag) {
    (window as WindowWithGtag).gtag!('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Page view tracking
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && (window as WindowWithGtag).gtag) {
    (window as WindowWithGtag).gtag!('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Contact form submission tracking
export const trackContactFormSubmit = () => {
  trackEvent('submit', 'contact_form', 'contact_form_submission');
};

// Link click tracking
export const trackLinkClick = (linkName: string) => {
  trackEvent('click', 'link', linkName, undefined);
};

// CTA button click tracking
export const trackCTAClick = (ctaName: string, location: string) => {
  trackEvent('click', 'cta', `${ctaName}_${location}`, undefined);
};

// Investment section view tracking
export const trackInvestmentView = (section: string) => {
  trackEvent('view', 'investment_section', section, undefined);
};
