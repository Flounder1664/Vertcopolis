/**
 * The window about our other game (owner, 2026-12-13): the Help menu with
 * its item under Sponsor, and the window it opens, on a computer and a
 * phone. Its own shard, `other-game`, as new features get. The window's
 * cover loads when the window opens, so each shot waits for it.
 */
import type { Page } from "playwright";
import { PHONE, type Scene, type Shot } from "../screenshot-env.ts";

/** Open the Help menu, pointing at the item. */
async function helpMenu(page: Page): Promise<void> {
  await page.keyboard.press("Escape");
  await page.locator("#mb-help").click();
  await page.waitForSelector("#mb-help-menu:not([hidden])", { timeout: 2000 });
  await page.locator("#mb-other-game").hover();
}

/** Open the window from its Help item and wait for the cover. */
async function otherGameWindow(page: Page): Promise<void> {
  await page.evaluate(() => window.game.ui.closeModal?.());
  await page.evaluate(() => document.getElementById("mb-other-game")?.click());
  await page.waitForSelector("#modal .modal-box [data-act='store']", { timeout: 4000 });
  await page.waitForFunction(
    () => {
      const img = document.querySelector("#modal .modal-box img");
      return img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0;
    },
    undefined,
    { timeout: 4000 },
  );
}

const still = (shot: Shot): Shot => ({ wait: 300, ...shot });

export const OTHER_GAME_SCENES: Scene[] = [
  {
    id: "other-game",
    outDir: "features",
    shots: [
      still({ name: "other-game-menu", setup: helpMenu }),
      still({ name: "other-game", keepDialogs: true, crop: "#modal .modal-box", setup: otherGameWindow }),
    ],
  },
  {
    id: "other-game-mobile",
    outDir: "features",
    viewport: PHONE,
    shots: [still({ name: "other-game-mobile", keepDialogs: true, setup: otherGameWindow })],
  },
];
