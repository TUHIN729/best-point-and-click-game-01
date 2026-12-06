/* Every line Momo and the scene can say. Dialogue is chosen from the
   state, so Momo remembers what the player has already done. */

export const DIALOGUE = {
  welcome:
    "Welcome in out of the rain, dear. The kettle is cold, the lantern is dark — and I am one cat short of a miracle.",
  momoFirst:
    "I am Momo, keeper of this little house. My paws are too small for matches, so the lantern waits on you.",
  momoAfterTea:
    "Moon tea! I can smell it from here. Now the lantern, dear — a tea house with no light is just a damp shed.",
  momoAfterLantern:
    "Oh, look at it glow. One more step and this night is saved — the kettle, dear. The kettle.",
  momoDone:
    "There it is. Tea, light, rain on the roof — the whole small miracle. You may sit by the window as long as you like.",
  kettleCold:
    "The kettle sits cold on the stove. It wants moon tea leaves, and I have none to spare in my paws.",
  kettleTeaSelected:
    "Moon tea in the kettle — listen. That little hiss is the leaves waking up.",
  kettleAlreadyBrewed:
    "The tea is brewed and steaming. No need to boil it twice; even miracles curdle.",
  lanternDark:
    "The lantern hangs dark. Paper and rain are old enemies — but a match would settle the argument.",
  lanternMatchesSelected:
    "A match! Careful now — the lantern catches like gossip.",
  lanternAlreadyLit:
    "It glows, it glows. Leave it be, dear; some lights are best admired.",
  wrongTeaOnLantern:
    "Tea leaves in a lantern? That is how you get a very expensive candle, dear.",
  wrongMatchesOnKettle:
    "Matches under the kettle? The stove is not lit yet — and my eyebrows would like to stay where they are.",
  wrongItemOnMomo:
    "For me? How kind. But Momo the cat cannot drink the puzzle, dear — the kettle and the lantern can.",
  itemPickedTea:
    "Moon Tea Tin in hand. The kettle is waiting, and so is the rain.",
  itemPickedMatches:
    "Matches in hand. One strike, one lantern — do not waste it on the window.",
  itemPutDown:
    "Back in the satchel it goes.",
  goalComplete:
    "The lantern glows — tea is served. Momo pours you the first cup. Night, saved.",
};

/** Pick the line Momo says when the player clicks her, from the state. */
export function momoLine(state) {
  if (state.served) return DIALOGUE.momoDone;
  if (state.teaBrewed && state.lanternLit) return DIALOGUE.momoDone;
  if (state.teaBrewed) return DIALOGUE.momoAfterTea;
  if (state.lanternLit) return DIALOGUE.momoAfterLantern;
  if (state.momoGreeted) return DIALOGUE.momoFirst;
  return DIALOGUE.momoFirst;
}

/** The line for clicking the kettle, from the state and the held item. */
export function kettleLine(state) {
  if (state.teaBrewed) return DIALOGUE.kettleAlreadyBrewed;
  if (state.selectedItem === "tea") return DIALOGUE.kettleTeaSelected;
  if (state.selectedItem === "matches") return DIALOGUE.wrongMatchesOnKettle;
  return DIALOGUE.kettleCold;
}

/** The line for clicking the lantern, from the state and the held item. */
export function lanternLine(state) {
  if (state.lanternLit) return DIALOGUE.lanternAlreadyLit;
  if (state.selectedItem === "matches") return DIALOGUE.lanternMatchesSelected;
  if (state.selectedItem === "tea") return DIALOGUE.wrongTeaOnLantern;
  return DIALOGUE.lanternDark;
}
