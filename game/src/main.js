/* Momo's Lantern Tea House — bootstrap: wire the hotspots and the satchel
   to the state, render, and honour ?shot= presets for screenshots. */

import { createGameState, resetGameState } from "./state.js";
import { DIALOGUE } from "./dialogue.js";
import { handleHotspotClick } from "./hotspots.js";
import { toggleSelectedItem } from "./inventory.js";
import { renderAll, renderDialogue, renderWelcome } from "./render.js";
import { applyShotPreset } from "./shots.js";

const state = createGameState();

// Screenshot presets (?shot=start|brew|lit|end) set the opening state.
const preset = new URLSearchParams(window.location.search).get("shot");
if (preset) applyShotPreset(state, preset);

wireHotspots();
wireInventory();
wirePlayAgain();

if (preset === "end") renderDialogue(DIALOGUE.goalComplete);
else if (preset === "brew") renderDialogue(DIALOGUE.kettleTeaSelected);
else if (preset === "lit") renderDialogue(DIALOGUE.lanternMatchesSelected);
else renderWelcome();
renderAll(state);

/** Every hotspot button answers its click at once — no dead buttons. */
function wireHotspots() {
  for (const button of document.querySelectorAll(".hotspot")) {
    button.addEventListener("click", () => {
      const result = handleHotspotClick(state, button.dataset.hotspot);
      renderDialogue(result.text);
      renderAll(state);
    });
  }
}

/** Every satchel item toggles in-hand, and says so in the dialogue bar. */
function wireInventory() {
  for (const button of document.querySelectorAll(".inventoryItem")) {
    button.addEventListener("click", () => {
      const now = toggleSelectedItem(state, button.dataset.item);
      if (now === "tea") renderDialogue(DIALOGUE.itemPickedTea);
      else if (now === "matches") renderDialogue(DIALOGUE.itemPickedMatches);
      else renderDialogue(DIALOGUE.itemPutDown);
      renderAll(state);
    });
  }
}

/** Play again resets the whole night: cold kettle, dark lantern, fresh cat. */
function wirePlayAgain() {
  document.getElementById("playAgain").addEventListener("click", () => {
    resetGameState(state);
    renderWelcome();
    renderAll(state);
  });
}
