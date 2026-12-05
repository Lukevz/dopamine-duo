/**
 * Newsletter endpoint on the Coach Claire production site.
 * That site's own links use https://coachclaireatl.vercel.app.
 * This path is Dopamine Duo's list, separate from Coach Claire's.
 * Change this one constant if the domain moves.
 */
export const SUBSCRIBE_URL = 'https://coachclaireatl.vercel.app/api/dopamine-duo/subscribe';

/**
 * Paperback checkout link. Leave this empty until the link exists.
 * An empty string keeps the "Coming soon" label and adds no buy button.
 */
export const BUY_URL = '';
