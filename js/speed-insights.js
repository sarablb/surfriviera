/**
 * Vercel Speed Insights initialization
 * This script injects Speed Insights tracking into the page
 */
import { injectSpeedInsights } from '../node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Speed Insights when the page loads
if (typeof window !== 'undefined') {
  injectSpeedInsights({
    debug: false, // Set to true for development debugging
  });
}
