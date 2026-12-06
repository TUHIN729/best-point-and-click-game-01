/* Game state for Momo's Lantern Tea House: one tiny goal, two steps,
   and an NPC who remembers what the player has already done. */

export function createGameState() {
  return {
    // The two puzzle steps, in story order: brew the tea, then light the lantern.
    teaBrewed: false,
    lanternLit: false,
    // Which inventory item the player is holding, or null.
    selectedItem: null,
    // Whether Momo has been greeted yet (she remembers).
    momoGreeted: false,
    // Whether the player has tried a wrong pairing (she teases about it).
    wrongTries: 0,
    // The end state: both steps done, tea served, lantern glowing.
    served: false,
  };
}

export function resetGameState(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
  return state;
}

/** True once the goal is complete: tea brewed and lantern lit. */
export function isGoalComplete(state) {
  return state.teaBrewed && state.lanternLit;
}
