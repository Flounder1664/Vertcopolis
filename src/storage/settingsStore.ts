import { SharedSettings, type SettingsStorage } from "@verticopolis/components/windows/sharedSettings";
import { DESKTOP_BUILD } from "../deployTarget";

/**
 * Where the player's settings are kept: this browser's storage, and in the
 * desktop build, shared with the other games in the shell when the shell
 * keeps settings (`SharedSettings` in the components). The sound levels and
 * switches (`vc.prefs`), the appearance scheme and the screen saver's choices
 * all read and write through {@link settingsStorage}, so a change made in
 * another game of the shell holds here the next time the game opens.
 *
 * Cost: in the desktop build, one local request as the game starts (before
 * the app is built, so every setting reads the shared copy), and one per
 * change of a shared setting. The web build makes none.
 */

let store: SettingsStorage | null = pageStorage();

/** The storage the settings read and write. */
export function settingsStorage(): SettingsStorage | null {
  return store;
}

/** Asks the shell for the shared settings, in the desktop build only, before
 *  the game reads any. Never rejects. */
export async function openSettingsStore(desktop = DESKTOP_BUILD): Promise<void> {
  store = await SharedSettings.open(pageStorage(), { inShell: desktop });
}

function pageStorage(): Storage | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}
