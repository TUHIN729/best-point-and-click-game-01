/* Rendering: apply the game state to the painted scene, the dialogue bar,
   the inventory strip and the end banner. Pure DOM/SVG class toggles. */

import { DIALOGUE } from "./dialogue.js";

const $ = (id) => document.getElementById(id);

/** Repaint everything from the state: scene, hotspots, inventory, banner. */
export function renderAll(state) {
  renderScene(state);
  renderHotspots(state);
  renderInventory(state);
  renderEndBanner(state);
}

/** The scene's visible changes: steam, flame, lantern glow, poured cup. */
export function renderScene(state) {
  $("kettleSteam").classList.toggle("steaming", state.teaBrewed);
  $("stoveFlame").classList.toggle("burning", state.teaBrewed);
  $("servedCup").classList.toggle("poured", state.teaBrewed);
  $("lanternHalo").classList.toggle("lit", state.lanternLit);
  $("lanternBody").classList.toggle("lit", state.lanternLit);
  $("warmWash").classList.toggle("lit", state.lanternLit);
}

/** A used hotspot turns green and stops pulsing; Momo's ring calms once greeted. */
export function renderHotspots(state) {
  $("hotspot-kettle").classList.toggle("used", state.teaBrewed);
  $("hotspot-lantern").classList.toggle("used", state.lanternLit);
  $("hotspot-momo").classList.toggle("used", state.momoGreeted && state.served);
}

/** The satchel: which item is in hand, which has been spent. */
export function renderInventory(state) {
  for (const itemId of ["tea", "matches"]) {
    const button = $(`item-${itemId}`);
    button.classList.toggle("selected", state.selectedItem === itemId);
    const spent = itemId === "tea" ? state.teaBrewed : state.lanternLit;
    button.classList.toggle("spent", spent);
  }
  const hint = $("inventoryHint");
  if (state.selectedItem === "tea") hint.textContent = "Moon Tea Tin in hand — now click the kettle.";
  else if (state.selectedItem === "matches") hint.textContent = "Matches in hand — now click the lantern.";
  else if (state.served) hint.textContent = "The satchel is empty; the night is saved.";
  else hint.textContent = "Click an item, then click where it belongs.";
}

/** The end banner appears only once the goal is complete. */
export function renderEndBanner(state) {
  $("endBanner").hidden = !state.served;
}

/** Show one dialogue line, with Momo as the speaker. */
export function renderDialogue(text) {
  $("dialogueText").textContent = text;
  $("statusLine").textContent = `Momo says: ${text}`;
}

/** The welcome line, shown when the game first opens. */
export function renderWelcome() {
  renderDialogue(DIALOGUE.welcome);
}
