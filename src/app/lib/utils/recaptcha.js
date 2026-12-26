/**
 * Loads the reCAPTCHA v3 script only when a visitor actually uses a form,
 * so it does not slow down every page load.
 */
let loader;

export function loadRecaptcha(siteKey) {
  if (typeof window === "undefined" || !siteKey) return Promise.resolve();
  if (window.grecaptcha) return Promise.resolve();
  if (!loader) {
    loader = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        loader = undefined; // allow a retry on the next submit
        resolve();
      };
      document.head.appendChild(script);
    });
  }
  return loader;
}
