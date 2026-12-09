<script lang="ts">
  import TreeView, { type TreeNode } from "graphite-ui/TreeView.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Folder from "carbon-icons-svelte/lib/Folder.svelte";
  import Document from "carbon-icons-svelte/lib/Document.svelte";
  import type { TreeId } from "graphite-ui/tree-view.js";

  const initial: TreeNode[] = [
    {
      id: "tree-alpha",
      text: "Alpha",
      icon: Folder,
      nodes: [
        { id: "tree-a1", text: "Apple", icon: Document },
        { id: "tree-a2", text: "Apricot", icon: Document },
        {
          id: "tree-disabled",
          text: "사용할 수 없는 항목",
          disabled: true,
          icon: Document,
        },
        {
          id: "tree-nested",
          text: "중첩 폴더",
          icon: Folder,
          nodes: [{ id: "tree-deep", text: "세 번째 단계", icon: Document }],
        },
      ],
    },
    {
      id: "tree-beta",
      text: "Beta",
      icon: Folder,
      nodes: [{ id: "tree-b1", text: "Banana", icon: Document }],
    },
    {
      id: "tree-lazy",
      text: "지연 불러오기",
      hasChildren: true,
      nodes: [],
      icon: Folder,
    },
    {
      id: "tree-link",
      text: "문서 링크",
      href: "#tree-link-target",
      icon: Document,
    },
    { id: 0, text: "숫자 식별자 0", icon: Document },
    {
      id: "tree-long",
      text: "긴 이름을 가진 항목의 전체 문자열을 브라우저 기본 툴팁으로 확인하는 예시입니다",
      icon: Document,
    },
  ];
  let nodes = $state(initial);
  let activeId = $state<TreeId>("");
  let selectedIds = $state<readonly TreeId[]>([]);
  let expandedIds = $state<readonly TreeId[]>([]);
  let checkedIds = $state<readonly TreeId[]>([]);
  let indeterminateIds = $state<readonly TreeId[]>([]);
  let size = $state<"default" | "compact">("default");
  let mode = $state<
    "single" | "node" | "shallow" | "deep" | "checkbox" | "checkbox-node"
  >("single");
  let autoCollapse = $state(false);
  let virtualize = $state(false);
  let virtualHeight = $state("rows");
  let events = $state<string[]>([]);
  let tree = $state<ReturnType<typeof TreeView>>();
  let lookup = $state("");
  let scrollRef = $state<HTMLUListElement | null>(null);
  function record(name: string, value: unknown) {
    events = [`${name}: ${JSON.stringify(value)}`, ...events].slice(0, 8);
  }
  function reset() {
    nodes = initial;
    activeId = "";
    selectedIds = [];
    checkedIds = [];
    expandedIds = [];
    events = [];
  }
  const bigNodes: TreeNode[] = Array.from({ length: 500 }, (_, index) => ({
    id: `large-${index}`,
    text: `항목 ${String(index).padStart(3, "0")}`,
    disabled: index === 499,
  }));
</script>

<div class="flex min-inline-0 flex-col gap-07">
  <div data-form-spacing="contained">
    <label class="type-label-01"
      >크기 <select aria-label="트리 크기" bind:value={size}
        ><option value="default">기본</option><option value="compact"
          >작게</option
        ></select
      ></label
    >
    <label class="type-label-01"
      >선택 방식 <select aria-label="트리 선택 방식" bind:value={mode}>
        <option value="single">단일 선택</option><option value="node"
          >다중 노드</option
        ><option value="shallow">다중 한 단계</option><option value="deep"
          >다중 전체 자식</option
        ><option value="checkbox">체크박스 전체 자식</option><option
          value="checkbox-node">체크박스 노드</option
        >
      </select></label
    >
    <label class="type-label-01"
      ><input type="checkbox" bind:checked={autoCollapse} /> 같은 단계 자동 접기</label
    >
    <label class="type-label-01"
      ><input type="checkbox" bind:checked={virtualize} /> 가상화</label
    >
  </div>
  <label class="type-label-01"
    >가상화 높이 <select aria-label="가상화 높이" bind:value={virtualHeight}
      ><option value="rows">6행</option><option value="default"
        >기본 설정</option
      ><option value="number">숫자 높이</option><option value="css"
        >CSS 높이</option
      ></select
    ></label
  >
  <div class="flex flex-wrap gap-03">
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => tree?.expandAll()}>모두 펼치기</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => tree?.collapseAll()}>모두 접기</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => tree?.expandNodes((node) => node.id === "tree-nested")}
      >일부 펼치기</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => tree?.collapseNodes((node) => node.id === "tree-alpha")}
      >일부 접기</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => tree?.showNode("tree-deep")}>중첩 항목 표시</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => {
        activeId = 0;
      }}>외부 활성값</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => {
        expandedIds = ["tree-beta"];
        selectedIds = ["tree-b1"];
      }}>외부 선택·펼침값</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => {
        checkedIds = ["tree-a1"];
      }}>외부 체크값</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => {
        nodes = nodes.map((node) =>
          node.id === "tree-lazy"
            ? {
                ...node,
                nodes: [
                  { id: "tree-loaded", text: "불러온 항목", icon: Document },
                ],
              }
            : node,
        );
      }}>자식 불러오기</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => {
        lookup = JSON.stringify([
          tree?.getNode(0),
          tree?.getNodes(["missing", "tree-alpha", 0]),
        ]);
      }}>노드 조회</Button
    >
    <Button
      expressive={true}
      layout="inline"
      size="small"
      onclick={() => {
        nodes = bigNodes;
      }}>500개 항목</Button
    >
    <Button expressive={true} layout="inline" size="small" onclick={reset}
      >트리 초기화</Button
    >
  </div>
  <div>
    <TreeView
      bind:this={tree}
      {nodes}
      {size}
      {autoCollapse}
      virtualize={!virtualize
        ? false
        : virtualHeight === "default"
          ? true
          : virtualHeight === "number"
            ? { containerHeight: 160, overscan: 1 }
            : virtualHeight === "css"
              ? { containerHeight: "10rem", overscan: 1 }
              : { maxVisibleRows: 6, overscan: 2 }}
      bind:activeId
      bind:selectedIds
      bind:expandedIds
      bind:checkedIds
      bind:indeterminateIds
      bind:scrollContainerRef={scrollRef}
      multiselect={mode !== "single"}
      multiselectMode={mode === "shallow" || mode === "deep" ? mode : "node"}
      selectionMode={mode.startsWith("checkbox") ? "checkbox" : "highlight"}
      checkMode={mode === "checkbox-node" ? "node" : "deep"}
      labelText="검증용 트리"
      onselect={(event) => record("select", event.detail)}
      onfocus={(event) => record("focus", event.detail)}
      ontoggle={(event) => record("toggle", event.detail)}
      oncheck={(event) => record("check", event.detail)}
      onselectchange={(event) => record("select:change", event.detail)}
      ontogglechange={(event) => record("toggle:change", event.detail)}
      oncheckchange={(event) => record("check:change", event.detail)}
    >
      {#snippet labelChildren()}검증용 트리 <span>사용자 라벨</span>{/snippet}
      {#snippet children({ node })}<span data-custom-node={node.id}
          >{node.text}</span
        >{/snippet}
      {#snippet childNodes({ node })}<li
          role="none"
          class="px-05 py-03 type-helper-text-01"
        >
          {node.text}의 자식을 기다리는 중
        </li>{/snippet}
    </TreeView>
  </div>
  <output aria-label="트리 상태" class="type-code-01 wrap-anywhere"
    >{JSON.stringify({
      activeId,
      selectedIds,
      expandedIds,
      checkedIds,
      indeterminateIds,
      scrollContainer: !!scrollRef,
    })}</output
  >
  <output aria-label="조회 결과" class="type-code-01 wrap-anywhere"
    >{lookup}</output
  >
  <ol
    aria-label="트리 이벤트"
    class="m-0 list-none p-0 type-code-01 wrap-anywhere"
  >
    {#each events as event, index (`${index}-${event}`)}<li>{event}</li>{/each}
  </ol>
  <p id="tree-link-target" class="type-body-compact-01">트리 링크 목적지</p>
  <TreeView
    labelText="숨긴 라벨 트리"
    hideLabel
    nodes={[
      {
        id: "hidden-root",
        text: "아이콘 없는 부모",
        nodes: [{ id: "hidden-leaf", text: "아이콘 없는 자식" }],
      },
      { id: "hidden-disabled", text: "비활성", disabled: true },
    ]}
  />
</div>
