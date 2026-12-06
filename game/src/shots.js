/* Screenshot presets: deterministic states for the maker's own screenshots.
   ?shot=start  — the game as it opens (cover candidates use the end state)
   ?shot=brew   — tea brewed, lantern still dark
   ?shot=lit    — lantern lit, tea not yet brewed
   ?shot=end    — goal complete: tea served, lantern glowing
   The presets only set the starting state; every hotspot still works. */

export const SHOT_PRESETS = ["start", "brew", "lit", "end"];

/** Apply one preset to a fresh state. Unknown names leave the state alone. */
export function applyShotPreset(state, preset) {
  if (preset === "brew") {
    state.teaBrewed = true;
    state.momoGreeted = true;
  } else if (preset === "lit") {
    state.lanternLit = true;
    state.momoGreeted = true;
  } else if (preset === "end") {
    state.teaBrewed = true;
    state.lanternLit = true;
    state.momoGreeted = true;
    state.served = true;
  }
  return state;
}
