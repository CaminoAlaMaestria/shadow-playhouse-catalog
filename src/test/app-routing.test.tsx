import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { APPS, getApp } from "@/lib/apps";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("includes DVD Retro Studio in Próximamente with routes and demo video", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const app = getApp("dvd-retro-studio");

    expect(app).toBeDefined();
    expect(app?.status).toBe("soon");
    expect(app?.video).toBe("/videos/dvd-retro-studio-demo.webm");
    expect(app?.screenshots.length).toBeGreaterThanOrEqual(5);
    expect(APPS.length).toBe(18);
    expect(router.matchRoutes("/apps/dvd-retro-studio").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/privacidad/dvd-retro-studio").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/terminos/dvd-retro-studio").at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("ensures every published app has an icon", () => {
    const published = APPS.filter((a) => a.status === "published");
    for (const app of published) {
      expect(app.icon, `${app.slug} missing icon`).toBeTruthy();
    }
  });
});
