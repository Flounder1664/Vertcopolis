import { html, type TemplateResult } from "lit-html";
import { openSettingsDialog } from "@verticopolis/components/windows/settingsDialog";
import type { UI } from "./UI";
import { trackAppAction } from "../analytics";
import { engineSuffix } from "../engineHost/engineLabel";
import { isSplashUp } from "../game/interactionState";

/**
 * The Settings dialog controller. The dialog itself is the components' (the
 * one every game shows); this hands it the live values and the game's
 * callbacks. `uiDialogs` re-exports it, so `UI.showSettings` is unchanged.
 */

/** The Settings dialog: sound levels and the presentation toggles. */
export function showSettings(ui: UI): void {
  trackAppAction("settings_open");
  // Same build constant the splash and About this game's line show; masked to a fixed
  // placeholder in screenshots (see pgMaskVersion, which keys on `.app-version`).
  const version = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "dev";
  // The Building section (the bridging toggle) shows only where the tower's
  // catalog says the player can switch bridging off (Modern); elsewhere
  // bridging is always on and the section never renders. Bridging belongs to a
  // tower, so the title screen (opened from Options > Settings, with only the
  // backdrop tower behind it) leaves the section out too.
  const catalog = ui.cb.getCatalog();
  const bridgingToggleable = catalog.economy.autoBridgeToggleable && !isSplashUp();
  // The passers-by switch shows only where the catalog lets the mode draw
  // decorative passers-by (Modern); a Classic tower has none to switch (#2091).
  const passersBy = catalog.rules.decorativePassersBy;
  openSettingsDialog(
    ui.modal,
    {
      volumes: ui.cb.getVolumes(),
      reducedMotion: document.documentElement.classList.contains("reduce-motion"),
      reducedMotionForced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      steadyClock: ui.cb.isSteadyClock(),
      steadyClockFixed: null,
      passersBy: passersBy ? ui.cb.isPassersBy() : null,
      autoBridge: bridgingToggleable ? ui.cb.isAutoBridge() : null,
    },
    {
      // Persistence is debounced by the onSetVolume handler in main.ts.
      setVolume: (kind, level) => ui.cb.onSetVolume(kind, level),
      toggleReducedMotion: () => ui.cb.onToggleReducedMotion(),
      toggleSteadyClock: () => ui.cb.onToggleSteadyClock(),
      togglePassersBy: () => ui.cb.onTogglePassersBy(),
      // A fault shows the switch as it was and passes on to the error report.
      toggleAutoBridge: () => ui.cb.onToggleAutoBridge(),
    },
    { about: settingsAbout(version, engineSuffix()) },
  );
}

/** The Settings dialog's footer line: the name with its mark, the version
 *  (`.app-version`, which screenshots mask) and the engine's suffix. */
export function settingsAbout(version: string, engine = ""): TemplateResult {
  return html`Verticopolis™ <span class="app-version">v${version}</span>${engine}`;
}
