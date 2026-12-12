// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 타일의 공통 외형과 선택 문맥을 공개 부품에서 공유한다.
import type { Readable, Writable } from "svelte/store";
import { motion, resolveDuration } from "@carbon/motion";

export const tileBase =
  "cf-tile type-body-compact-01 relative block box-border min-block-size-xl min-inline-32 outline-2 -outline-offset-2 outline-transparent focus:outline-focus";
export const tileSelectable =
  "border pe-[calc(2*var(--cds-spacing-05)+var(--cds-icon-size-01))] [transition:all_var(--tile-duration)_var(--tile-easing)] [.cf-tile-input:focus+&]:outline-focus motion-reduce:transition-none";
export const tileMotion = `--tile-duration:${resolveDuration("moderate-01")};--tile-icon-duration:${resolveDuration("fast-02")};--tile-easing:${motion("standard", "productive")}`;
export const tileCheckmark =
  "cf-tile-checkmark absolute inset-bs-05 inset-e-05 block block-icon-01 inline-icon-01 [transition:all_var(--tile-icon-duration)_var(--tile-easing)] motion-reduce:transition-none [&>svg]:rounded-full";
export type TileGroupContext = {
  selectedValue: Writable<string | undefined>;
  groupName: Readable<string | undefined>;
  fallbackName: string;
  groupRequired: Readable<boolean | undefined>;
  add: (data: { checked: boolean; value: string }) => void;
  update: (value: string) => void;
};
export type SelectableTileGroupContext = {
  selectedValues: Writable<string[]>;
  groupName: Readable<string | undefined>;
  add: (data: { selected: boolean; value: string }) => void;
  remove: (value: string) => void;
  update: (data: {
    selected: boolean;
    value: string;
    shiftKey: boolean;
  }) => void;
};
