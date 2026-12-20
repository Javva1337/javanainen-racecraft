import { MEDIA_ITEMS } from "./media";

/** En bild per plats. Bildtext och alt-text kommer från det verifierade bildarkivet. */
export const portraits = ["gallery-5", "gallery-2", "gallery-1"].map((name) => {
  const item = MEDIA_ITEMS.find((photo) => photo.src === `/images/${name}.jpg`);
  if (!item) throw new Error(`Bild saknas i arkivet: ${name}`);
  return item;
});
