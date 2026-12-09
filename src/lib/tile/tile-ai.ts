import type { Snippet } from "svelte";

export type TileDecoration = {
  decorator?: Snippet;
  slug?: Snippet;
  hasRoundedCorners?: boolean;
};
export type TileContrastStyleFlags = {
  "enable-experimental-tile-contrast"?: boolean;
  "enable-tile-contrast"?: boolean;
};
export type TileSelectionStyleFlags = TileContrastStyleFlags & {
  "enable-v12-tile-radio-icons"?: boolean;
};
export type RadioTileFeatureFlags = {
  "enable-v12-tile-radio-icons"?: boolean;
};
export type ClickableTileFeatureFlags = {
  "enable-v12-tile-default-icons"?: boolean;
};

export function tileHasContrast(flags: TileContrastStyleFlags | undefined) {
  return !!(
    flags?.["enable-tile-contrast"] ||
    flags?.["enable-experimental-tile-contrast"]
  );
}
