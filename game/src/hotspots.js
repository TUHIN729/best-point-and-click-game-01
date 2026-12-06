/* The three hotspots: what each one does when clicked, given the state
   and the item in hand. Every hotspot always answers — no dead buttons. */

import { DIALOGUE, kettleLine, lanternLine, momoLine } from "./dialogue.js";
import { clearSelectedItem } from "./inventory.js";
import { isGoalComplete } from "./state.js";

export const HOTSPOTS = [
  { id: "kettle", label: "Kettle", hint: "the brass kettle on the stove" },
  { id: "lantern", label: "Lantern", hint: "the paper lantern" },
  { id: "momo", label: "Momo", hint: "Momo the cat" },
];

/**
 * Handle a hotspot click. Mutates the state, and returns the dialogue
 * line to show plus whether the scene changed visibly.
 */
export function handleHotspotClick(state, hotspotId) {
  if (hotspotId === "kettle") return clickKettle(state);
  if (hotspotId === "lantern") return clickLantern(state);
  return clickMomo(state);
}

function clickKettle(state) {
  if (state.teaBrewed) return { text: kettleLine(state), changed: false };
  if (state.selectedItem === "tea") {
    state.teaBrewed = true;
    clearSelectedItem(state);
    return finishIfDone(state, DIALOGUE.kettleTeaSelected);
  }
  if (state.selectedItem) state.wrongTries += 1;
  return { text: kettleLine(state), changed: false };
}

function clickLantern(state) {
  if (state.lanternLit) return { text: lanternLine(state), changed: false };
  if (state.selectedItem === "matches") {
    state.lanternLit = true;
    clearSelectedItem(state);
    return finishIfDone(state, DIALOGUE.lanternMatchesSelected);
  }
  if (state.selectedItem) state.wrongTries += 1;
  return { text: lanternLine(state), changed: false };
}

function clickMomo(state) {
  if (state.selectedItem) {
    state.wrongTries += 1;
    clearSelectedItem(state);
    return { text: DIALOGUE.wrongItemOnMomo, changed: false };
  }
  const firstGreeting = !state.momoGreeted;
  state.momoGreeted = true;
  return { text: momoLine(state), changed: firstGreeting };
}

/** When the second step lands, the goal completes and the end state opens. */
function finishIfDone(state, text) {
  if (isGoalComplete(state)) {
    state.served = true;
    return { text: DIALOGUE.goalComplete, changed: true };
  }
  return { text, changed: true };
}
