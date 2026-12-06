/* The satchel: two objects, picked up and used. Clicking an inventory
   item selects it (in hand); clicking it again puts it back. */

export const INVENTORY_ITEMS = [
  { id: "tea", name: "Moon Tea Tin", hint: "Moon Tea Tin in hand — the kettle is waiting." },
  { id: "matches", name: "Matches", hint: "Matches in hand — the lantern is waiting." },
];

/** Select an item, or deselect it when it is already in hand. Returns the new selection. */
export function toggleSelectedItem(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  return state.selectedItem;
}

/** The item currently in hand, or null. */
export function selectedItem(state) {
  return state.selectedItem;
}

/** After an item is used on its hotspot, it leaves the hand. */
export function clearSelectedItem(state) {
  state.selectedItem = null;
}
