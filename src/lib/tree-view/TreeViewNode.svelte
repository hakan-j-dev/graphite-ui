<script lang="ts" module>
  export function computeTreeLeafDepth(node: HTMLElement | null): number {
    if (!node) return 0;
    let depth = node.tagName === "LI" ? 1 : 0;
    let parent = node.parentElement;
    while (parent && parent.getAttribute("role") !== "tree") {
      if (parent.tagName === "LI") depth++;
      parent = parent.parentElement;
    }
    return depth;
  }
  export function findParentTreeNode(
    node: HTMLElement | null,
  ): HTMLElement | null {
    if (!node || node.getAttribute("role") === "tree") return null;
    if (node.matches('[data-tree-branch="true"]')) return node;
    return findParentTreeNode(node.parentElement);
  }
</script>

<script lang="ts">
  import { getContext, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import CaretDown from "carbon-icons-svelte/lib/CaretDown.svelte";
  import Checkbox from "../checkbox/Checkbox.svelte";
  import Self from "./TreeViewNode.svelte";
  import {
    treeViewContext,
    type TreeViewContext,
  } from "./tree-view-context.js";
  import {
    expandable,
    type TreeId,
    type TreeNode,
    type TreeNodeSnippet,
  } from "./tree-view.js";

  // Svelte 원본의 단계별 들여쓰기에 더하는 표시 요소별 시작 위치다.
  const BRANCH_INDENT_REM = 1;
  const ICON_LEAF_INDENT_REM = 2;
  const LEAF_INDENT_REM = 2.5;

  type Props = {
    leaf?: boolean;
    id?: TreeId;
    text?: string;
    disabled?: boolean;
    level?: number;
    posinset?: number;
    setsize?: number;
    href?: string;
    target?: string;
    icon?: TreeNode["icon"];
    nodes?: readonly TreeNode[];
    hasChildren?: boolean;
    nodeData?: TreeNode;
    virtual?: boolean;
    children?: TreeNodeSnippet;
    childNodes?: TreeNodeSnippet;
  };
  let {
    leaf = false,
    id = "",
    text = "",
    disabled = false,
    level = 1,
    posinset = 1,
    setsize = 1,
    href,
    target,
    icon,
    nodes,
    hasChildren = false,
    nodeData,
    virtual = false,
    children,
    childNodes,
    ...custom
  }: Props = $props();
  const context = getContext<TreeViewContext>(treeViewContext);
  let rowFocused = $state(false);
  const data = $derived(
    nodeData ?? {
      ...custom,
      id,
      text,
      disabled,
      href,
      target,
      icon,
      ...(nodes ? { nodes } : {}),
      hasChildren,
    },
  );
  const branch = $derived(
    virtual
      ? expandable(data)
      : Array.isArray(data.nodes) || !!data.hasChildren,
  );
  const expanded = $derived(branch && context.expanded.has(data.id));
  const node = $derived({
    ...context.live(data),
    leaf: nodeData ? !branch : leaf,
    expanded,
  });
  let previousActive: TreeId | undefined;
  $effect(() => {
    const current = context.activeId;
    const currentNode = data;
    const selected = context.selected.has(data.id);
    untrack(() => {
      if (currentNode.id === current && previousActive !== current && !selected)
        context.selectOnActive(currentNode);
      previousActive = current;
    });
  });
  const isLink = $derived(data.href !== undefined && !branch);
  const isCheckbox = $derived(context.checkbox && data.href === undefined);
  const isSelected = $derived(isCheckbox ? node.checked : node.selected);
  const Icon = $derived(data.icon);
  let subtreeRendered = $state(untrack(() => expanded));
  $effect(() => {
    if (expanded) subtreeRendered = true;
  });
  const indent = $derived(
    `${
      level -
      1 +
      (isCheckbox || branch
        ? BRANCH_INDENT_REM
        : data.icon
          ? ICON_LEAF_INDENT_REM
          : LEAF_INDENT_REM)
    }rem`,
  );
  const transitionStyle = `--tree-duration:${resolveDuration("fast-02")};--tree-easing:${motion("standard", "productive")}`;
  const baseClass = $derived([
    "cf-tree-node block bg-layer-01 text-text-secondary outline-none",
    data.disabled
      ? "cursor-not-allowed bg-field-01 text-text-disabled"
      : "cursor-pointer",
    virtual
      ? "ps-(--tree-indent)"
      : branch || isCheckbox
        ? "ps-05"
        : data.icon
          ? "ps-07"
          : "ps-08",
    data.icon && !virtual && "[&_.cf-tree-node]:ms-03",
    isLink && "no-underline",
    virtual && (context.compact ? "block-size-xs" : "block-size-sm"),
  ]);
  const labelClass = $derived([
    "cf-tree-label group/tree-label relative box-border flex flex-1 items-center type-body-compact-01 -ms-(--tree-indent) ps-(--tree-indent) pe-05",
    context.compact ? "min-block-size-xs" : "min-block-size-sm",
    !branch && !context.compact && "py-[calc((var(--cds-size-sm)-1.125rem)/2)]",
    data.disabled
      ? "text-text-disabled bg-field-01"
      : "hover:bg-layer-hover-01 hover:text-text-primary",
    !data.disabled && rowFocused && "outline-2 -outline-offset-2 outline-focus",
    isSelected &&
      !data.disabled &&
      "bg-layer-selected-01 text-text-primary hover:bg-layer-selected-hover-01",
    context.activeId === data.id &&
      "before:absolute before:inset-s-0 before:inset-bs-0 before:block-full before:inline-02 before:bg-interactive before:content-['']",
  ]);
  const iconClass = $derived(
    [
      "cf-tree-icon min-inline-05 min-block-05 shrink-0 me-03 in-data-[tree-disabled=true]:fill-icon-disabled",
      branch ? "ms-02" : "ms-03",
      data.disabled
        ? "fill-icon-disabled"
        : isSelected
          ? "fill-icon-primary"
          : "fill-icon-secondary group-hover/tree-label:fill-icon-primary",
    ]
      .filter(Boolean)
      .join(" "),
  );
  function click(event: MouseEvent) {
    event.stopPropagation();
    if (data.disabled) {
      event.preventDefault();
      return;
    }
    if (isCheckbox) event.preventDefault();
    context.activate(data, event);
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet label()}
  <div class={labelClass}>
    {#if isCheckbox}
      <span data-tree-checkbox class="inline-flex shrink-0"
        ><Checkbox
          decorative
          hideLabel
          noMargin
          labelText=""
          disabled={!!data.disabled}
          checked={node.checked}
          indeterminate={node.indeterminate}
        /></span
      >
    {/if}
    {#if branch}
      <button
        type="button"
        tabindex="-1"
        disabled={!!data.disabled}
        aria-label={`${data.text} ${expanded ? "접기" : "펼치기"}`}
        aria-expanded={expanded}
        class={[
          "flex inline-06 block-06 shrink-0 items-center border-0 bg-transparent -ms-02 ps-02 outline-none",
          data.icon ? "me-0" : "me-02",
          data.disabled ? "cursor-not-allowed" : "cursor-pointer",
        ]}
        onclick={() => context.toggle(data)}
        ><CaretDown
          size={16}
          class={[
            "transition-transform duration-(--tree-duration) ease-(--tree-easing) motion-reduce:transition-none",
            expanded ? "rotate-0" : "-rotate-90",
            data.disabled
              ? "fill-icon-disabled"
              : isSelected
                ? "fill-icon-primary"
                : "fill-icon-secondary group-hover/tree-label:fill-icon-primary",
          ].join(" ")}
        /></button
      >
    {/if}
    <span class="flex min-inline-0 items-center">
      {#if Icon}<Icon class={iconClass} size={16} />{/if}
      <span
        id={`${context.treeId}-${data.id}-label`}
        title={String(data.text ?? "")}
        class={[
          "block overflow-hidden text-ellipsis whitespace-nowrap",
          branch && "type-tree-node-label ps-02",
        ]}
      >
        {#if children}{@render children({ node })}{:else}{data.text}{/if}
      </span>
    </span>
  </div>
{/snippet}

{#snippet row()}
  <svelte:element
    this={isLink ? "a" : "li"}
    id={String(data.id)}
    role="treeitem"
    data-tree-row-id={data.id}
    data-tree-branch={branch}
    data-tree-disabled={data.disabled || undefined}
    href={isLink && !data.disabled ? data.href : undefined}
    target={isLink && !data.disabled ? data.target : undefined}
    rel={isLink && data.target === "_blank" ? "noopener noreferrer" : undefined}
    tabindex={data.disabled ? undefined : context.tabStop(data.id) ? 0 : -1}
    aria-current={context.activeId === data.id
      ? isLink
        ? "page"
        : true
      : undefined}
    aria-selected={isCheckbox || data.disabled ? undefined : node.selected}
    aria-checked={isCheckbox
      ? node.indeterminate
        ? "mixed"
        : node.checked
      : undefined}
    aria-disabled={!!data.disabled}
    aria-expanded={branch ? expanded : undefined}
    aria-level={level}
    aria-posinset={posinset}
    aria-setsize={setsize}
    aria-labelledby={`${context.treeId}-${data.id}-label`}
    aria-owns={branch && !virtual
      ? `${context.treeId}-${data.id}-subtree`
      : undefined}
    class={baseClass}
    style={`${transitionStyle};--tree-indent:${indent}`}
    onclick={click}
    onfocus={() => {
      rowFocused = true;
      context.focus(data);
    }}
    onblur={() => {
      rowFocused = false;
    }}
  >
    {@render label()}
    {#if branch && !virtual}
      <ul
        id={`${context.treeId}-${data.id}-subtree`}
        role="group"
        aria-labelledby={`${context.treeId}-${data.id}-label`}
        hidden={!expanded}
        class="m-0 list-none p-0"
      >
        {#if subtreeRendered}
          {#if data.hasChildren && !data.nodes?.length}
            {#if childNodes}{@render childNodes({ node })}{/if}
          {:else}
            {#each data.nodes ?? [] as child, index (child.id)}
              <Self
                nodeData={child}
                level={level + 1}
                posinset={index + 1}
                setsize={data.nodes?.length ?? 0}
                {children}
                {childNodes}
              />
            {/each}
          {/if}
        {/if}
      </ul>
    {/if}
  </svelte:element>
{/snippet}

{#if isLink}<li role="none">{@render row()}</li>{:else}{@render row()}{/if}
