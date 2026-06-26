/**
 * Google Analytics 4 (GA4) Tracking Utility
 * Provides safe, developer-friendly and production-ready event tracking.
 */

// Retrieve Google Analytics Measurement ID from environment variables or use a default test ID
const MEASUREMENT_ID = (import.meta as any).env.VITE_GA_MEASUREMENT_ID || 'G-P4B9EPXJQN';


// Extend the global Window interface to support gtag
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

/**
 * Initializes Google Analytics 4 by dynamically injecting the global site tag script.
 */
export function initGA() {
  if (typeof window === 'undefined') return;

  // Prevent double-initialization
  if (window.gtag) {
    return;
  }

  try {
    // 1. Create and inject the script tag
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.appendChild(script);

    // 2. Initialize the dataLayer and gtag function
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };

    // 3. Configure Google Analytics
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, {
      send_page_view: true,
      cookie_flags: 'SameSite=None;Secure', // Ensure compatibility with iframe-based preview environments
    });

    console.log(`[GA4] Initialized successfully with ID: ${MEASUREMENT_ID}`);
  } catch (error) {
    console.error('[GA4] Failed to initialize Google Analytics:', error);
  }
}

/**
 * Sends a generic tracking event to Google Analytics 4.
 * Includes console logging in development mode for easy debugging.
 */
export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === 'undefined') return;

  // Track event parameters with custom dimensions or defaults
  const trackingParams = {
    ...params,
    timestamp: new Date().toISOString(),
    hostname: window.location.hostname,
    path: window.location.pathname,
  };

  // Safe execution
  if (window.gtag) {
    try {
      window.gtag('event', eventName, trackingParams);
    } catch (error) {
      console.error(`[GA4] Error firing event '${eventName}':`, error);
    }
  }

  // Always log in development for high visibility and debuggability
  if ((import.meta as any).env.DEV) {
    console.info(
      `%c[GA4 Event]%c ${eventName}`,
      'background: #38BDF8; color: #0F172A; padding: 2px 6px; font-weight: bold; font-family: monospace;',
      'color: inherit; font-family: monospace;',
      trackingParams
    );
  }
}

/**
 * Specialized tracking helper for Call-to-Action (CTA) clicks.
 * Highly recommended for landing page performance monitoring.
 * 
 * @param ctaName Name of the button or action (e.g. 'Solicitar Cotización', 'Ver Proyectos')
 * @param section Section where the button resides (e.g. 'Hero', 'Navbar', 'Footer')
 * @param additionalContext Any extra parameters to track (e.g. selected services, price estimates)
 */
export function trackCTA(ctaName: string, section: string, additionalContext: Record<string, any> = {}) {
  trackEvent('cta_click', {
    cta_name: ctaName,
    section: section,
    ...additionalContext,
  });
}
