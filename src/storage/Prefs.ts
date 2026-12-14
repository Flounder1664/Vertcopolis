import { loadPrefs as loadFrom, savePrefs as saveTo, type Prefs } from "@verticopolis/components/windows/settingsPrefs";
import { settingsStorage } from "./settingsStore";

/**
 * The player's settings (sound levels, the mute, reduced motion, the steady
 * clock, the passers-by), kept DELIBERATELY apart from the save: they never
 * travel with a shared or exported tower or touch the simulation. The model
 * and its storage key (`vc.prefs`) are the components' (`settingsPrefs`), so
 * every game reads them alike; this binds them to the game's settings
 * storage, which the desktop build shares with the other games in its shell.
 * Corrupt or absent JSON reads as the defaults.
 */
export type { Prefs };
export { reducedMotionActive } from "@verticopolis/components/windows/settingsPrefs";

export function loadPrefs(): Prefs {
  return loadFrom(settingsStorage());
}

export function savePrefs(p: Prefs): void {
  saveTo(p, settingsStorage());
}
