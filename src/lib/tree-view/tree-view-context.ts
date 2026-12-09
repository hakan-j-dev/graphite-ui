import type { TreeId, TreeLiveNode, TreeNode } from "./tree-view.js";

export const treeViewContext = Symbol("careflow:TreeView");
export type TreeViewContext = {
  readonly treeId: string;
  readonly activeId: TreeId;
  readonly selected: ReadonlySet<TreeId>;
  readonly checked: ReadonlySet<TreeId>;
  readonly indeterminate: ReadonlySet<TreeId>;
  readonly expanded: ReadonlySet<TreeId>;
  readonly focusedId: TreeId | null;
  readonly compact: boolean;
  readonly checkbox: boolean;
  readonly virtual: boolean;
  tabStop(id: TreeId): boolean;
  live(node: TreeNode): TreeLiveNode;
  activate(node: TreeNode, event: MouseEvent | KeyboardEvent): void;
  toggle(node: TreeNode): void;
  selectOnActive(node: TreeNode): void;
  focus(node: TreeNode): void;
  keydown(event: KeyboardEvent): void;
};
