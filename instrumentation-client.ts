import posthog from "posthog-js";

posthog.init("phc_ybMf9XikGnpujiHgiLTXdHFmcMkmxc7PDP26spP2fc4W", {
  api_host: "https://us.i.posthog.com",
  defaults: "2026-08-30",
});

posthog.register({
  app_name: "portfolio",
});