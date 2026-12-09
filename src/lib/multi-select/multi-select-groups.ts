// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 그룹 순서와 혼합 높이 행의 실제 항목 인덱스를 고정 원본대로 유지한다.
const NO_GROUP = -1;
const PREVIOUS_ROW = 1;
export type Groupable = { id: unknown; group?: string };
export type GroupHeader<Item> = { id: symbol; group: string; items: Item[] };
export type GroupRows<Item> = {
  rows: Array<Item | GroupHeader<Item>>;
  itemIndexByRow: number[];
  rowIndexByItem: number[];
  groupIndexByRow: number[];
  headers: GroupHeader<Item>[];
};
export type GroupRun<Item> = {
  key: string | symbol;
  start: number;
  rows: Array<Item | GroupHeader<Item>>;
  groupIndex: number;
};
export function orderByGroup<Entry>(
  entries: Entry[],
  getGroup: (entry: Entry) => string | undefined,
  compare?: (a: Entry, b: Entry) => number,
) {
  const ungrouped: Entry[] = [],
    groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    const group = getGroup(entry);
    if (!group) {
      ungrouped.push(entry);
      continue;
    }
    const bucket = groups.get(group);
    if (bucket) bucket.push(entry);
    else groups.set(group, [entry]);
  }
  if (compare) ungrouped.sort(compare);
  for (const bucket of groups.values()) {
    if (compare) bucket.sort(compare);
    for (const entry of bucket) ungrouped.push(entry);
  }
  return ungrouped;
}
export function hoistWithinGroups<Item extends { group?: string }>(
  items: readonly Item[],
  predicate: (item: Item) => boolean,
) {
  const result: Item[] = [];
  let rest: Item[] = [],
    runGroup = items[0]?.group || "";
  for (const item of items) {
    const group = item.group || "";
    if (group !== runGroup) {
      result.push(...rest);
      rest = [];
      runGroup = group;
    }
    if (predicate(item)) result.push(item);
    else rest.push(item);
  }
  result.push(...rest);
  return result;
}
export function createGroupRows<Item extends Groupable>() {
  const headerKeys = new Map<string, symbol>();
  return function buildGroupRows(items: readonly Item[]): GroupRows<Item> {
    const rows: GroupRows<Item>["rows"] = [],
      itemIndexByRow: number[] = [],
      rowIndexByItem: number[] = [],
      groupIndexByRow: number[] = [],
      headers: GroupHeader<Item>[] = [],
      seen = new Set<string>();
    let prevGroup = "";
    for (const [index, item] of items.entries()) {
      const group = item.group || "";
      if (group && group !== prevGroup) {
        let key = seen.has(group) ? undefined : headerKeys.get(group);
        if (!key) {
          key = Symbol(group);
          if (!seen.has(group)) headerKeys.set(group, key);
        }
        seen.add(group);
        const header = { id: key, group, items: [] as Item[] };
        headers.push(header);
        rows.push(header);
        itemIndexByRow.push(NO_GROUP);
        groupIndexByRow.push(headers.length - PREVIOUS_ROW);
      }
      if (group) headers[headers.length - PREVIOUS_ROW].items.push(item);
      rowIndexByItem.push(rows.length);
      rows.push(item);
      itemIndexByRow.push(index);
      groupIndexByRow.push(group ? headers.length - PREVIOUS_ROW : NO_GROUP);
      prevGroup = group;
    }
    return { rows, itemIndexByRow, rowIndexByItem, groupIndexByRow, headers };
  };
}
export function splitGroupRuns<Item extends Groupable>(
  rows: readonly (Item | GroupHeader<Item>)[],
  start: number,
  groupRows: GroupRows<Item> | null,
): GroupRun<Item>[] {
  if (!groupRows)
    return [{ key: "rows", start, rows: [...rows], groupIndex: NO_GROUP }];
  const runs: GroupRun<Item>[] = [];
  for (const [offset, row] of rows.entries()) {
    const groupIndex = groupRows.groupIndexByRow[start + offset],
      run = runs[runs.length - PREVIOUS_ROW];
    if (run && run.groupIndex === groupIndex) {
      run.rows.push(row);
      continue;
    }
    runs.push({
      key:
        groupIndex > NO_GROUP
          ? groupRows.headers[groupIndex].id
          : `ungrouped-${start + offset}`,
      start: start + offset,
      rows: [row],
      groupIndex,
    });
  }
  return runs;
}
