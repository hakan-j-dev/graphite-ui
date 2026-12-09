// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Writable } from "svelte/store";
import type { MenuCloseTrigger } from "./menu.js";
export type CarbonContextMenuContext = {
  focusedIndex: Writable<number>;
  position: Writable<[number, number]>;
  close: (trigger: MenuCloseTrigger) => void;
  setPopup: (open: boolean) => void;
  readonly level: number;
  readonly open: boolean;
};
export type CarbonContextMenuGroupContext = {
  currentIds: Writable<readonly string[]>;
  addOption: (data: { id: string }) => void;
  toggleOption: (data: { id: string }) => void;
};
export type CarbonContextMenuRadioGroupContext = {
  currentId: Writable<string>;
  radioIds: Writable<readonly string[]>;
  addOption: (data: { id: string }) => void;
  setOption: (data: { id: string }) => void;
};
