import { afterEach, describe, expect, it, vi } from "vitest";
import { openSettingsStore, settingsStorage } from "./settingsStore";

afterEach(async () => {
  vi.unstubAllGlobals();
  localStorage.clear();
  await openSettingsStore(false);
});

describe("the game's settings storage", () => {
  it("is this browser's storage on the web, with no request made", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    await openSettingsStore(false);
    settingsStorage()!.setItem("vc.appearance", "skyline");
    expect(localStorage.getItem("vc.appearance")).toBe("skyline");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("takes the shell's shared settings in the desktop build, and sends a change back", async () => {
    const puts: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_path: string, init?: RequestInit) => {
        if (init?.method === "PUT") {
          puts.push(String(init.body));
          return { status: 204, ok: true, json: async () => null };
        }
        return { status: 200, ok: true, json: async () => ({ "vc.appearance": "high_contrast" }) };
      }),
    );
    await openSettingsStore(true);
    expect(settingsStorage()!.getItem("vc.appearance")).toBe("high_contrast");
    expect(localStorage.getItem("vc.appearance")).toBe("high_contrast");
    settingsStorage()!.setItem("vc.appearance", "standard");
    await vi.waitFor(() => expect(puts).toEqual([JSON.stringify({ "vc.appearance": "standard" })]));
  });

  it("falls back to this browser's storage when the shell keeps no settings", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ status: 404, ok: false, json: async () => null })),
    );
    localStorage.setItem("vc.appearance", "skyline");
    await openSettingsStore(true);
    expect(settingsStorage()!.getItem("vc.appearance")).toBe("skyline");
  });
});
