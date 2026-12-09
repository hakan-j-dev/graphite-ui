<script lang="ts" module>
  export type {
    TreeNode,
    TreeLiveNode,
    ShowNodeOptions,
    TreeViewExpandedChange,
    TreeViewSelectionChange,
    TreeViewCheckChange,
  } from "./tree-view.js";
</script>

<script lang="ts">
  import { onDestroy, setContext, tick, untrack, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { SvelteSet } from "svelte/reactivity";
  import TreeViewNode from "./TreeViewNode.svelte";
  import {
    treeViewContext,
    type TreeViewContext,
  } from "./tree-view-context.js";
  import {
    changes,
    equalIds,
    expandable,
    flattenTree,
    resolveChecks,
    selectionUnit,
    toggleCheck,
    type TreeId,
    type TreeNode,
    type TreeLiveNode,
    type TreeNodeSnippet,
    type ShowNodeOptions,
    type TreeViewExpandedChange,
    type TreeViewSelectionChange,
    type TreeViewCheckChange,
    type TreeVirtualize,
  } from "./tree-view.js";

  const COMPACT_ROW_HEIGHT_PX = 24;
  const ROW_HEIGHT_PX = 32;
  const TYPEAHEAD_RESET_DELAY_MS = 500;
  const NEXT_NODE_OFFSET = 1;
  const ROOT_LEVEL = 1;

  type Props = Omit<
    HTMLAttributes<HTMLUListElement>,
    "children" | "onfocus" | "onselect" | "ontoggle"
  > & {
    nodes?: readonly TreeNode[];
    activeId?: TreeId;
    selectedIds?: readonly TreeId[];
    expandedIds?: readonly TreeId[];
    size?: "default" | "compact";
    labelText?: string;
    hideLabel?: boolean;
    autoCollapse?: boolean;
    multiselect?: boolean;
    multiselectMode?: "node" | "shallow" | "deep";
    selectionMode?: "highlight" | "checkbox";
    checkMode?: "node" | "deep";
    checkedIds?: readonly TreeId[];
    indeterminateIds?: readonly TreeId[];
    virtualize?: TreeVirtualize;
    scrollContainerRef?: HTMLUListElement | null;
    children?: TreeNodeSnippet;
    childNodes?: TreeNodeSnippet;
    labelChildren?: Snippet;
    onselect?: (event: CustomEvent<TreeLiveNode>) => void;
    onfocus?: (event: CustomEvent<TreeLiveNode>) => void;
    ontoggle?: (event: CustomEvent<TreeLiveNode>) => void;
    oncheck?: (event: CustomEvent<TreeLiveNode>) => void;
    onselectchange?: (event: CustomEvent<TreeViewSelectionChange>) => void;
    ontogglechange?: (event: CustomEvent<TreeViewExpandedChange>) => void;
    oncheckchange?: (event: CustomEvent<TreeViewCheckChange>) => void;
  };
  let {
    nodes = [],
    activeId = $bindable<TreeId>(""),
    selectedIds = $bindable<readonly TreeId[]>([]),
    expandedIds = $bindable<readonly TreeId[]>([]),
    size = "default",
    labelText = "",
    hideLabel = false,
    autoCollapse = false,
    multiselect = false,
    multiselectMode = "node",
    selectionMode = "highlight",
    checkMode = "deep",
    checkedIds = $bindable<readonly TreeId[]>([]),
    indeterminateIds = $bindable<readonly TreeId[]>([]),
    virtualize,
    scrollContainerRef = $bindable<HTMLUListElement | null>(null),
    children,
    childNodes,
    labelChildren,
    onselect,
    onfocus,
    ontoggle,
    oncheck,
    onselectchange,
    ontogglechange,
    oncheckchange,
    onkeydown,
    onscroll,
    class: className,
    ...rest
  }: Props = $props();
  const uniqueId = $props.id();
  const treeId = `tree-${uniqueId}`;
  const labelId = `label-${uniqueId}`;
  let ref = $state<HTMLUListElement | null>(null);
  let focusedId = $state<TreeId | null>(null);
  let scrollTop = $state(0);
  let measuredHeight = $state(0);
  let modifier = $state(false);
  let anchorId: TreeId | null = null;
  let gestureId: TreeId | undefined;
  let typeAhead = "";
  let typeAheadTimer: ReturnType<typeof setTimeout> | undefined;
  const selected = $derived(new Set(selectedIds));
  const checked = $derived(new Set(checkedIds));
  const expanded = $derived(new Set(expandedIds));
  const indeterminate = $derived(new Set(indeterminateIds));
  const checkbox = $derived(selectionMode === "checkbox");
  const multiple = $derived(multiselect && !checkbox);
  const all = $derived(flattenTree(nodes));
  const byId = $derived(new Map(all.map((row) => [row.node.id, row])));
  const visible = $derived(flattenTree(nodes, expanded));
  const enabled = $derived(
    visible.filter((row) => {
      if (row.node.disabled) return false;
      if (virtualize) return true;
      let parentId = row.parentId;
      while (parentId !== null) {
        const parent = byId.get(parentId);
        if (parent?.node.disabled) return false;
        parentId = parent?.parentId ?? null;
      }
      return true;
    }),
  );
  const virtualConfig = $derived(
    virtualize
      ? {
          maxVisibleRows: 10,
          overscan: 3,
          containerHeight: undefined as number | string | undefined,
          ...(typeof virtualize === "object" ? virtualize : {}),
        }
      : null,
  );
  const rowHeight = $derived(
    size === "compact" ? COMPACT_ROW_HEIGHT_PX : ROW_HEIGHT_PX,
  );
  const viewportHeight = $derived(
    virtualConfig
      ? typeof virtualConfig.containerHeight === "number"
        ? virtualConfig.containerHeight
        : measuredHeight || virtualConfig.maxVisibleRows * rowHeight
      : 0,
  );
  const containerHeight = $derived(
    virtualConfig
      ? typeof virtualConfig.containerHeight === "string"
        ? virtualConfig.containerHeight
        : `${virtualConfig.containerHeight ?? virtualConfig.maxVisibleRows * rowHeight}px`
      : undefined,
  );
  const maxScroll = $derived(
    Math.max(0, visible.length * rowHeight - viewportHeight),
  );
  const boundedScroll = $derived(Math.min(Math.max(0, scrollTop), maxScroll));
  const start = $derived(
    virtualConfig
      ? Math.max(
          0,
          Math.floor(boundedScroll / rowHeight) - virtualConfig.overscan,
        )
      : 0,
  );
  const end = $derived(
    virtualConfig
      ? Math.min(
          visible.length,
          Math.ceil((boundedScroll + viewportHeight) / rowHeight) +
            virtualConfig.overscan,
        )
      : visible.length,
  );
  const rendered = $derived(visible.slice(start, end));
  const tabAnchor = $derived.by(() => {
    const candidates = virtualConfig
      ? rendered.filter((row) =>
          enabled.some((item) => item.node.id === row.node.id),
        )
      : enabled;
    if (candidates.some((row) => row.node.id === focusedId)) return focusedId;
    if (candidates.some((row) => row.node.id === activeId)) return activeId;
    return (
      candidates.find((row) => selected.has(row.node.id))?.node.id ??
      candidates[0]?.node.id ??
      null
    );
  });

  function live(node: TreeNode): TreeLiveNode {
    return {
      ...node,
      disabled: !!node.disabled,
      expanded:
        (virtualConfig
          ? expandable(node)
          : Array.isArray(node.nodes) || !!node.hasChildren) &&
        expanded.has(node.id),
      leaf: !Array.isArray(node.nodes) && !node.hasChildren,
      selected: selected.has(node.id),
      checked: checked.has(node.id),
      indeterminate: indeterminate.has(node.id),
    };
  }
  function ancestors(id: TreeId) {
    const ids: TreeId[] = [];
    let parentId = byId.get(id)?.parentId;
    while (parentId !== undefined && parentId !== null) {
      ids.unshift(parentId);
      parentId = byId.get(parentId)?.parentId;
    }
    return ids;
  }
  function expandNode(node: TreeNode, value: boolean) {
    const next = new SvelteSet(expandedIds);
    if (value) {
      if (autoCollapse) {
        const parentId = byId.get(node.id)?.parentId;
        for (const row of all)
          if (row.parentId === parentId && row.node.id !== node.id)
            next.delete(row.node.id);
      }
      next.add(node.id);
    } else next.delete(node.id);
    expandedIds = [...next];
  }
  function toggle(node: TreeNode) {
    if (node.disabled) return;
    expandNode(node, !expanded.has(node.id));
    ontoggle?.(new CustomEvent("toggle", { detail: live(node) }));
  }
  function toggleUnit(node: TreeNode) {
    const next = new SvelteSet(selectedIds);
    const unit = selectionUnit(node, multiple ? multiselectMode : "node");
    if (next.has(node.id)) unit.forEach((id) => next.delete(id));
    else unit.forEach((id) => next.add(id));
    selectedIds = [...next];
    anchorId = node.id;
  }
  function activate(node: TreeNode, event: MouseEvent | KeyboardEvent) {
    if (node.disabled) return;
    gestureId = node.id;
    activeId = node.id;
    if (checkbox) {
      if (node.href !== undefined) {
        onselect?.(new CustomEvent("select", { detail: live(node) }));
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLInputElement &&
        event instanceof MouseEvent &&
        event.detail === 0
      )
        return;
      if (
        event.type !== "keydown" &&
        !(target instanceof Element && target.closest("[data-tree-checkbox]"))
      )
        return;
      checkedIds = toggleCheck(
        nodes,
        checkedIds,
        node.id,
        !checked.has(node.id),
        checkMode !== "node",
      );
      indeterminateIds = resolveChecks(
        nodes,
        checkedIds,
        checkMode !== "node",
      ).indeterminateIds;
      oncheck?.(new CustomEvent("check", { detail: live(node) }));
      return;
    }
    if (multiple) {
      if ((event.metaKey || event.ctrlKey) && !event.shiftKey) toggleUnit(node);
      else if (event.shiftKey && anchorId !== null) {
        const from = enabled.findIndex((row) => row.node.id === anchorId);
        const to = enabled.findIndex((row) => row.node.id === node.id);
        if (from < 0 || to < 0) {
          selectedIds = selectionUnit(node, multiselectMode);
          anchorId = node.id;
        } else
          selectedIds = [
            ...new Set(
              enabled
                .slice(Math.min(from, to), Math.max(from, to) + 1)
                .flatMap((row) => selectionUnit(row.node, multiselectMode)),
            ),
          ];
      } else {
        selectedIds = selectionUnit(node, multiselectMode);
        anchorId = node.id;
      }
    } else selectedIds = [node.id];
    onselect?.(new CustomEvent("select", { detail: live(node) }));
  }
  function selectOnActive(node: TreeNode) {
    if (checkbox || node.id === gestureId) return;
    selectedIds = multiple
      ? [...new Set([...selectedIds, ...selectionUnit(node, multiselectMode)])]
      : [node.id];
  }
  function focus(node: TreeNode) {
    focusedId = node.id;
    onfocus?.(new CustomEvent("focus", { detail: live(node) }));
  }
  async function focusId(id: TreeId) {
    focusedId = id;
    if (virtualConfig && ref) {
      const index = visible.findIndex((row) => row.node.id === id);
      if (index < 0) return;
      const top = index * rowHeight;
      if (top < scrollTop) scrollTop = top;
      else if (top + rowHeight > scrollTop + viewportHeight)
        scrollTop = top + rowHeight - viewportHeight;
      ref.scrollTop = scrollTop;
    }
    await tick();
    if (focusedId !== id) return;
    ref
      ?.querySelector<HTMLElement>(
        `[data-tree-row-id="${CSS.escape(String(id))}"]`,
      )
      ?.focus({ preventScroll: !!virtualConfig });
  }
  function keydown(event: KeyboardEvent) {
    const target =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-tree-row-id]")
        : null;
    const row = target
      ? visible.find(
          (item) => String(item.node.id) === target.dataset.treeRowId,
        )
      : byId.get(focusedId ?? tabAnchor ?? "");
    if (!row || row.node.disabled) return;
    const node = row.node;
    const isBranch = virtualConfig
      ? expandable(node)
      : Array.isArray(node.nodes) || !!node.hasChildren;
    const index = enabled.findIndex((item) => item.node.id === node.id);
    const key = event.key;
    event.stopPropagation();
    if (
      key.length === 1 &&
      key !== " " &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      event.preventDefault();
      clearTimeout(typeAheadTimer);
      typeAhead += key.toLocaleLowerCase();
      typeAheadTimer = setTimeout(() => {
        typeAhead = "";
      }, TYPEAHEAD_RESET_DELAY_MS);
      const query = [...typeAhead].every(
        (character) => character === typeAhead[0],
      )
        ? typeAhead[0]
        : typeAhead;
      for (let offset = NEXT_NODE_OFFSET; offset <= enabled.length; offset++) {
        const candidate =
          enabled[(Math.max(index, 0) + offset) % enabled.length];
        if (
          String(candidate.node.text ?? "")
            .trim()
            .toLocaleLowerCase()
            .startsWith(query)
        ) {
          void focusId(candidate.node.id);
          break;
        }
      }
      return;
    }
    if (
      multiple &&
      event.ctrlKey &&
      (event.code === "KeyA" || key.toLowerCase() === "a")
    ) {
      event.preventDefault();
      selectedIds = [
        ...new Set([...selectedIds, ...enabled.map((item) => item.node.id)]),
      ];
      return;
    }
    if (
      [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
        " ",
      ].includes(key)
    )
      event.preventDefault();
    let next = index;
    if (key === "ArrowUp") next = Math.max(0, index - 1);
    if (key === "ArrowDown") next = Math.min(enabled.length - 1, index + 1);
    if (key === "Home") next = 0;
    if (key === "End") next = enabled.length - 1;
    if (next !== index && enabled[next]) {
      void focusId(enabled[next].node.id);
      if (
        multiple &&
        event.ctrlKey &&
        event.shiftKey &&
        (key === "Home" || key === "End")
      ) {
        selectedIds = [
          ...new Set([
            ...selectedIds,
            ...enabled
              .slice(Math.min(index, next), Math.max(index, next) + 1)
              .map((item) => item.node.id),
          ]),
        ];
      } else if (
        multiple &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        (key === "ArrowUp" || key === "ArrowDown")
      ) {
        const nextNode = enabled[next].node;
        gestureId = nextNode.id;
        activeId = nextNode.id;
        toggleUnit(nextNode);
        onselect?.(new CustomEvent("select", { detail: live(nextNode) }));
      }
      return;
    }
    if (key === "ArrowRight" && isBranch) {
      if (!expanded.has(node.id)) toggle(node);
      else {
        const child = enabled.find((item) => item.parentId === node.id);
        if (child) void focusId(child.node.id);
      }
    }
    if (key === "ArrowLeft") {
      if (isBranch && expanded.has(node.id)) toggle(node);
      else if (row.parentId !== null) void focusId(row.parentId);
    }
    if (key === "Enter" || key === " ") {
      if (key === "Enter" && node.href !== undefined && !isBranch) return;
      event.preventDefault();
      if (key === "Enter" && isBranch) toggle(node);
      activate(node, event);
    }
  }
  export function expandAll() {
    expandedIds = all
      .filter((row) => expandable(row.node))
      .map((row) => row.node.id);
  }
  export function collapseAll() {
    expandedIds = [];
  }
  export function expandNodes(
    filterNode: (node: TreeNode) => boolean = () => true,
  ) {
    expandedIds = [
      ...new Set([
        ...expandedIds,
        ...all
          .filter(
            (row) =>
              expandable(row.node) &&
              (filterNode(row.node) ||
                row.node.nodes?.some(
                  (child) => filterNode(child) && child.nodes,
                )),
          )
          .map((row) => row.node.id),
      ]),
    ];
  }
  export function collapseNodes(
    filterNode: (node: TreeNode) => boolean = () => true,
  ) {
    expandedIds = expandedIds.filter((id) => {
      const node = byId.get(id)?.node;
      return !node || !filterNode(node);
    });
  }
  export function getNode(id: TreeId) {
    return byId.get(id)?.node ?? null;
  }
  export function getNodes(ids: readonly TreeId[]) {
    return ids.map(getNode).filter((node) => node !== null);
  }
  export function showNode(id: TreeId, options: ShowNodeOptions = {}) {
    const node = getNode(id);
    if (!node) return;
    if (options.expand !== false)
      expandedIds = [...new Set([...expandedIds, ...ancestors(id)])];
    if (options.select !== false) {
      gestureId = id;
      activeId = id;
      if (checkbox)
        checkedIds = toggleCheck(
          nodes,
          checkedIds,
          id,
          true,
          checkMode !== "node",
        );
      else
        selectedIds = selectionUnit(node, multiple ? multiselectMode : "node");
    }
    if (options.focus !== false) void tick().then(() => focusId(id));
  }
  setContext<TreeViewContext>(treeViewContext, {
    treeId,
    get activeId() {
      return activeId;
    },
    get selected() {
      return selected;
    },
    get checked() {
      return checked;
    },
    get indeterminate() {
      return indeterminate;
    },
    get expanded() {
      return expanded;
    },
    get focusedId() {
      return focusedId;
    },
    get compact() {
      return size === "compact";
    },
    get checkbox() {
      return checkbox;
    },
    get virtual() {
      return !!virtualConfig;
    },
    tabStop: (id) => id === tabAnchor,
    live,
    activate,
    toggle,
    selectOnActive,
    focus,
    keydown,
  });

  let previousActive = untrack(() => activeId);
  $effect(() => {
    const current = activeId;
    const currentNode = byId.get(current)?.node;
    const collapse = autoCollapse;
    untrack(() => {
      if (previousActive === current) return;
      previousActive = current;
      if (current !== gestureId) gestureId = undefined;
      if (collapse && currentNode) {
        for (const id of ancestors(current)) {
          const node = getNode(id);
          if (node) expandNode(node, true);
        }
      }
    });
  });
  $effect(() => {
    const result = checkbox
      ? resolveChecks(nodes, checkedIds, checkMode !== "node")
      : { checkedIds, indeterminateIds: [] };
    if (!equalIds(checkedIds, result.checkedIds))
      checkedIds = result.checkedIds;
    if (!equalIds(indeterminateIds, result.indeterminateIds))
      indeterminateIds = result.indeterminateIds;
  });
  let previousSelected = untrack(() => [...selectedIds]);
  let previousExpanded = untrack(() => [...expandedIds]);
  let previousChecked = untrack(() => [...checkedIds]);
  $effect(() => {
    const ids = [...selectedIds];
    untrack(() => {
      if (!equalIds(previousSelected, ids)) {
        const detail = { selectedIds: ids, ...changes(previousSelected, ids) };
        previousSelected = ids;
        void tick().then(() =>
          onselectchange?.(new CustomEvent("select:change", { detail })),
        );
      }
    });
  });
  $effect(() => {
    const ids = [...expandedIds];
    untrack(() => {
      if (!equalIds(previousExpanded, ids)) {
        const detail = { expandedIds: ids, ...changes(previousExpanded, ids) };
        previousExpanded = ids;
        void tick().then(() =>
          ontogglechange?.(new CustomEvent("toggle:change", { detail })),
        );
      }
    });
  });
  $effect(() => {
    const ids = [...checkedIds];
    const partial = [...indeterminateIds];
    untrack(() => {
      if (!equalIds(previousChecked, ids)) {
        const detail = {
          checkedIds: ids,
          indeterminateIds: partial,
          ...changes(previousChecked, ids),
        };
        previousChecked = ids;
        void tick().then(() =>
          oncheckchange?.(new CustomEvent("check:change", { detail })),
        );
      }
    });
  });
  $effect(() => {
    const next = virtualConfig ? ref : null;
    if (scrollContainerRef !== next) scrollContainerRef = next;
    if (!virtualConfig || !ref) return;
    const element = ref;
    const observer = new ResizeObserver(() => {
      measuredHeight = element.clientHeight;
    });
    observer.observe(element);
    return () => observer.disconnect();
  });
  $effect(() => {
    if (virtualConfig && ref && scrollTop > maxScroll) {
      scrollTop = maxScroll;
      ref.scrollTop = maxScroll;
    }
  });
  $effect(() => {
    if (!multiple) {
      modifier = false;
      return;
    }
    const update = (event: KeyboardEvent) => {
      modifier = event.ctrlKey || event.metaKey || event.shiftKey;
    };
    const clear = () => {
      modifier = false;
    };
    window.addEventListener("keydown", update, true);
    window.addEventListener("keyup", update, true);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);
    return () => {
      window.removeEventListener("keydown", update, true);
      window.removeEventListener("keyup", update, true);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
    };
  });
  function scroll(
    event: UIEvent & { currentTarget: EventTarget & HTMLUListElement },
  ) {
    const element = event.currentTarget;
    const owned = element.contains(document.activeElement);
    scrollTop = element.scrollTop;
    onscroll?.(event);
    if (owned)
      void tick().then(() => {
        if (document.activeElement === document.body)
          element.focus({ preventScroll: true });
      });
  }
  onDestroy(() => clearTimeout(typeAheadTimer));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if !hideLabel}
  <div id={labelId} class="type-label-01 mb-03 text-text-secondary">
    {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
  </div>
{/if}
<ul
  {...rest}
  bind:this={ref}
  role="tree"
  tabindex={virtualConfig ? -1 : undefined}
  aria-label={hideLabel ? labelText : undefined}
  aria-labelledby={hideLabel ? undefined : labelId}
  aria-multiselectable={multiple || checkbox || undefined}
  class={[
    "cf-tree m-0 list-none overflow-hidden p-0 type-body-compact-01 text-text-secondary",
    virtualConfig && "overflow-y-auto",
    multiple && modifier && "select-none",
    className,
  ]}
  style:block-size={containerHeight}
  onmousedowncapture={(event) => {
    modifier = multiple && (event.ctrlKey || event.metaKey || event.shiftKey);
  }}
  onscroll={scroll}
  onkeydown={(event) => {
    onkeydown?.(event);
    keydown(event);
  }}
>
  {#if virtualConfig}
    {#if start > 0}<li
        role="none"
        style:block-size={`${start * rowHeight}px`}
      ></li>{/if}
    {#each rendered as row (row.node.id)}
      <TreeViewNode
        nodeData={row.node}
        level={row.level}
        posinset={row.posinset}
        setsize={row.setsize}
        virtual
        {children}
        {childNodes}
      />
    {/each}
    {#if end < visible.length}<li
        role="none"
        style:block-size={`${(visible.length - end) * rowHeight}px`}
      ></li>{/if}
  {:else}
    {#each nodes as node, index (node.id)}
      <TreeViewNode
        nodeData={node}
        level={ROOT_LEVEL}
        posinset={index + 1}
        setsize={nodes.length}
        {children}
        {childNodes}
      />
    {/each}
  {/if}
</ul>
