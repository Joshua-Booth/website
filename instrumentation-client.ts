import { POSTHOG, SITE_URL } from "@/shared/config/site";

// Started once the browser is idle, so PostHog's script stays off the critical
// path. Only the live site starts it, so local builds, audits and deploy
// previews send no events.

async function startPostHog() {
  // The slim build with only the parts the site uses, so the code for surveys,
  // product tours, chat and experiments is never downloaded
  const [{ default: posthog }, extensions] = await Promise.all([
    import("posthog-js/dist/module.slim"),
    import("posthog-js/dist/extension-bundles"),
  ]);

  posthog.init(POSTHOG.key, {
    __extensionClasses: {
      ...extensions.AnalyticsExtensions,
      ...extensions.SessionReplayExtensions,
      ...extensions.ErrorTrackingExtensions,
      ...extensions.ToolbarExtensions,
    },
    api_host: POSTHOG.proxyHost,
    ui_host: POSTHOG.uiHost,
    // Page views on client-side navigation come from the history tracking in
    // PostHog's `defaults`
    defaults: "2026-01-30",
    person_profiles: "always",
    // Flags are decided when the site is built, so the browser doesn't ask for
    // them again on every view
    advanced_disable_feature_flags: true,
  });
}

if (location.hostname === new URL(SITE_URL).hostname) {
  const start = () => void startPostHog();

  // eslint-disable-next-line baseline-js/use-baseline -- falls back to the timeout below
  if ("requestIdleCallback" in window) requestIdleCallback(start);
  else setTimeout(start, 1500);
}
