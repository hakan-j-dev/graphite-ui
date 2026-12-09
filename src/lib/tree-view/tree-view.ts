// Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE
// Carbon TreeView의 선택·계층 연산을 Svelte 상태와 분리해 유지합니다.
import type { Component, Snippet } from "svelte";

export type TreeId = string | number;
export type TreeNode<Id extends TreeId = TreeId> = {
  id: Id;
  text: unknown;
  icon?: Component<{ class?: string; size?: number }>;
  disabled?: boolean;
  href?: string;
  target?: string;
  hasChildren?: boolean;
  nodes?: readonly TreeNode<Id>[];
  [key: string]: unknown;
};
export type TreeLiveNode<Node extends TreeNode = TreeNode> = Node & {
  expanded: boolean;
  leaf: boolean;
  selected: boolean;
  checked: boolean;
  indeterminate: boolean;
};
export type TreeNodeSnippet = Snippet<[{ node: TreeLiveNode }]>;
export type TreeRow = {
  node: TreeNode;
  level: number;
  posinset: number;
  setsize: number;
  parentId: TreeId | null;
};
export type ShowNodeOptions = {
  expand?: boolean;
  select?: boolean;
  focus?: boolean;
};
export type TreeChange = { added: TreeId[]; removed: TreeId[] };
export type TreeViewExpandedChange = TreeChange & {
  expandedIds: readonly TreeId[];
};
export type TreeViewSelectionChange = TreeChange & {
  selectedIds: readonly TreeId[];
};
export type TreeViewCheckChange = TreeChange & {
  checkedIds: readonly TreeId[];
  indeterminateIds: readonly TreeId[];
};
export type TreeVirtualize =
  | boolean
  | {
      maxVisibleRows?: number;
      containerHeight?: number | string;
      overscan?: number;
    };

export function expandable(node: TreeNode) {
  return !!node.nodes?.length || node.hasChildren === true;
}
export function flattenTree(
  nodes: readonly TreeNode[],
  expanded?: ReadonlySet<TreeId>,
) {
  const rows: TreeRow[] = [];
  const stack: {
    nodes: readonly TreeNode[];
    index: number;
    level: number;
    parentId: TreeId | null;
  }[] = [{ nodes, index: 0, level: 1, parentId: null }];
  while (stack.length) {
    const frame = stack[stack.length - 1];
    if (frame.index >= frame.nodes.length) {
      stack.pop();
      continue;
    }
    const index = frame.index++;
    const node = frame.nodes[index];
    rows.push({
      node,
      level: frame.level,
      posinset: index + 1,
      setsize: frame.nodes.length,
      parentId: frame.parentId,
    });
    if (node.nodes?.length && (!expanded || expanded.has(node.id))) {
      stack.push({
        nodes: node.nodes,
        index: 0,
        level: frame.level + 1,
        parentId: node.id,
      });
    }
  }
  return rows;
}
export function selectionUnit(
  node: TreeNode,
  mode: "node" | "shallow" | "deep",
) {
  if (node.disabled) return [];
  if (mode === "node") return [node.id];
  if (mode === "shallow")
    return [
      node.id,
      ...(node.nodes ?? [])
        .filter((child) => !child.disabled)
        .map((child) => child.id),
    ];
  const ids: TreeId[] = [];
  const visit = (current: TreeNode) => {
    if (current.disabled) return;
    ids.push(current.id);
    current.nodes?.forEach(visit);
  };
  visit(node);
  return ids;
}
export function equalIds(left: readonly TreeId[], right: readonly TreeId[]) {
  return (
    left.length === right.length &&
    left.every((id, index) => id === right[index])
  );
}
export function changes(
  previous: readonly TreeId[],
  next: readonly TreeId[],
): TreeChange {
  const before = new Set(previous);
  const after = new Set(next);
  return {
    added: next.filter((id) => !before.has(id)),
    removed: previous.filter((id) => !after.has(id)),
  };
}
export function resolveChecks(
  nodes: readonly TreeNode[],
  checkedIds: readonly TreeId[],
  cascade: boolean,
) {
  const all = flattenTree(nodes);
  if (!cascade) {
    const known = new Set(all.map((row) => row.node.id));
    return {
      checkedIds: [...new Set(checkedIds)].filter((id) => known.has(id)),
      indeterminateIds: [] as TreeId[],
    };
  }
  const seed = new Set(checkedIds);
  const checked = new Set<TreeId>();
  const indeterminate = new Set<TreeId>();
  function visit(
    node: TreeNode,
    inherited: boolean,
  ): { checked: boolean; indeterminate: boolean } | null {
    if (node.disabled) return null;
    const isChecked = inherited || seed.has(node.id);
    const children = (node.nodes ?? [])
      .map((child) => visit(child, isChecked))
      .filter((result) => result !== null);
    if (!children.length) {
      if (isChecked) checked.add(node.id);
      return { checked: isChecked, indeterminate: false };
    }
    if (children.every((child) => child.checked)) {
      checked.add(node.id);
      return { checked: true, indeterminate: false };
    }
    if (children.some((child) => child.checked || child.indeterminate)) {
      indeterminate.add(node.id);
      return { checked: false, indeterminate: true };
    }
    return { checked: false, indeterminate: false };
  }
  nodes.forEach((node) => visit(node, false));
  return {
    checkedIds: all
      .filter((row) => checked.has(row.node.id))
      .map((row) => row.node.id),
    indeterminateIds: all
      .filter((row) => indeterminate.has(row.node.id))
      .map((row) => row.node.id),
  };
}
export function toggleCheck(
  nodes: readonly TreeNode[],
  checkedIds: readonly TreeId[],
  id: TreeId,
  checked: boolean,
  cascade: boolean,
) {
  const next = new Set(checkedIds);
  const all = flattenTree(nodes);
  const entry = all.find((row) => row.node.id === id);
  if (!entry || entry.node.disabled) return [...next];
  if (!cascade) {
    if (checked) next.add(id);
    else next.delete(id);
    return [...next];
  }
  if (checked)
    selectionUnit(entry.node, "deep").forEach((value) => next.add(value));
  else {
    flattenTree([entry.node]).forEach((row) => next.delete(row.node.id));
    let parentId = entry.parentId;
    while (parentId !== null) {
      next.delete(parentId);
      parentId = all.find((row) => row.node.id === parentId)?.parentId ?? null;
    }
  }
  return resolveChecks(nodes, [...next], true).checkedIds;
}
