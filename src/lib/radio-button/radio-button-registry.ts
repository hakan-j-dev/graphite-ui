// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Svelte 원본처럼 이름이 같은 독립 라디오의 바인딩을 함께 해제한다.
import { get, writable, type Writable } from "svelte/store";
type Group = {
  selectedKey: Writable<object | undefined>;
  members: Set<object>;
};
const groups = new Map<string, Group>();
export function registerRadioButton(
  name: string,
  key: object,
  checked: boolean,
) {
  if (typeof window === "undefined")
    return {
      selectedKey: writable(checked ? key : undefined),
      unregister() {},
    };
  let group = groups.get(name);
  if (!group) {
    group = { selectedKey: writable(undefined), members: new Set() };
    groups.set(name, group);
  }
  const current = group;
  current.members.add(key);
  if (checked) current.selectedKey.set(key);
  return {
    selectedKey: current.selectedKey,
    unregister() {
      current.members.delete(key);
      if (get(current.selectedKey) === key) current.selectedKey.set(undefined);
      if (current.members.size === 0) groups.delete(name);
    },
  };
}
export function updateGroupSelection(name: string, key: object) {
  groups.get(name)?.selectedKey.set(key);
}
