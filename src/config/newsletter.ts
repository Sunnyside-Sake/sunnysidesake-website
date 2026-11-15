/**
 * Newsletter signup configuration.
 *
 * The site is fully static on GitHub Pages — there is no server to receive a
 * form post, so the only options are a third-party endpoint or nothing.
 * PLAN.md §12 picked Buttondown; this file is the single place that choice
 * lives, so swapping provider means editing one object, not hunting templates.
 *
 * HOW TO TURN IT ON
 *   1. Create the list at buttondown.com and note the account's username.
 *   2. Put that username below.
 *   3. Rebuild. The section appears on the home page automatically.
 *
 * Until `username` is filled in the whole section is omitted from the build.
 * That is deliberate: the alternatives are a visibly disabled form, which
 * reads as broken, or a live-looking form that silently swallows addresses,
 * which is worse. No section at all is the honest state.
 *
 * NOTE ON BEHAVIOUR: this is a plain form POST, so a subscriber briefly lands
 * on Buttondown's own confirmation page rather than staying here. That is the
 * reliable option — the alternative is a fetch() from the browser, which
 * depends on the endpoint sending permissive CORS headers and would be the
 * first client-side JavaScript on a site that currently ships none. Worth
 * revisiting once there is a real account to test against.
 */

export interface NewsletterConfig {
  /** Buttondown account username. Empty string disables the whole section. */
  username: string;
  /** Endpoint builder, kept here so a provider swap is local to this file. */
  action: (username: string) => string;
}

export const newsletter: NewsletterConfig = {
  username: '',
  action: (username) =>
    `https://buttondown.com/api/emails/embed-subscribe/${username}`,
};

export const newsletterEnabled = newsletter.username.trim() !== '';
export const newsletterAction = newsletterEnabled
  ? newsletter.action(newsletter.username.trim())
  : '';
