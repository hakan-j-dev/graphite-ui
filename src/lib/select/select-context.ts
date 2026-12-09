import type { Writable } from "svelte/store";

export type SelectValue = string | number;

// SelectItem은 Select와 TimePickerSelect의 원본 문맥 계약을 함께 따른다.
export type CarbonSelectContext = {
  selectedValue: Writable<SelectValue | undefined>;
  setDefaultValue(id: string, value: SelectValue): void;
  syncNativeSelectValue?: () => void;
};
