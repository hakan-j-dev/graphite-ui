<script lang="ts">
  import { setContext, untrack } from "svelte";
  import ListBox from "graphite-ui/ListBox.svelte";
  import ListBoxField from "graphite-ui/ListBoxField.svelte";
  import ListBoxMenu from "graphite-ui/ListBoxMenu.svelte";
  import ListBoxMenuItem from "graphite-ui/ListBoxMenuItem.svelte";
  import ListBoxMenuIcon from "graphite-ui/ListBoxMenuIcon.svelte";
  import ListBoxSelection from "graphite-ui/ListBoxSelection.svelte";
  let open = $state(false);
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let light = $state(false);
  let inline = $state(false);
  let wrapOptions = $state(false);
  let portal = $state(false);
  let align = $state<"start" | "end">("start");
  let direction = $state<"top" | "bottom">("bottom");
  let size = $state<"xs" | "sm" | "lg" | "xl" | undefined>();
  let field = $state<HTMLButtonElement | null>(null);
  let menu = $state<HTMLDivElement | null>(null);
  let selection = $state<HTMLDivElement | null>(null);
  let highlightedId = $state<string | null>(null);
  let active = $state("alpha");
  let countMode = $state("none");
  let mounted = $state(true);
  let showBeta = $state(true);
  let hiddenGamma = $state(false);
  let standaloneHighlighted = $state(false);
  let events = $state<
    { name: string; prevented: boolean; stopped: boolean; detail?: unknown }[]
  >([]);
  let contextRefs = $state<{ field?: string; selection?: string }>();
  setContext("carbon:MultiSelect", {
    declareRef({ key, ref }: { key: "field" | "selection"; ref: HTMLElement }) {
      untrack(() => (contextRefs = { ...contextRefs, [key]: ref.tagName }));
    },
  });
  const items = [
    { id: "alpha", text: "Alpha 첫 번째 옵션" },
    { id: "beta", text: "Beta 비활성 옵션", disabled: true },
    {
      id: "gamma",
      text: "Gamma 매우 긴 옵션 텍스트가 여러 줄로 자연스럽게 표시되어야 하며 제목과 접근성 속성은 그대로 유지합니다. ".repeat(
        3,
      ),
    },
  ];
  function observeEvents(node: HTMLDivElement) {
    const click = (event: MouseEvent) => note("parent-click", event);
    const keydown = (event: KeyboardEvent) => note("parent-keydown", event);
    node.addEventListener("click", click);
    node.addEventListener("keydown", keydown);
    return {
      destroy() {
        node.removeEventListener("click", click);
        node.removeEventListener("keydown", keydown);
      },
    };
  }
  function note(name: string, event: Event, detail?: unknown) {
    events = [
      ...events,
      {
        name,
        prevented: event.defaultPrevented,
        stopped: event.cancelBubble,
        detail,
      },
    ];
  }
</script>

<main class="p-05 flex flex-col gap-07 min-inline-0">
  <h1 class="type-heading-04">ListBox 공개 여섯 부품</h1>
  <p>
    값과 키보드 선택 정책은 소비자가 소유하고, 각 부품의 원본 네이티브 이벤트를
    확인합니다.
  </p>
  <div class="flex flex-wrap gap-03" data-control-context="inline">
    <button id="list-box-open" onclick={() => (open = !open)}>열림 전환</button>
    <button
      id="list-box-highlight-alpha"
      onclick={() => (highlightedId = "list-item-alpha")}>Alpha 강조</button
    >
    <button
      id="list-box-highlight-beta"
      onclick={() => (highlightedId = "list-item-beta")}>비활성 강조</button
    >
    <button
      id="list-box-highlight-gamma"
      onclick={() => (highlightedId = "list-item-gamma")}>Gamma 강조</button
    >
    <button id="list-box-clear-highlight" onclick={() => (highlightedId = null)}
      >강조 해제</button
    >
    <button id="list-box-active-gamma" onclick={() => (active = "gamma")}
      >Gamma 선택</button
    >
    <button id="list-box-toggle-mount" onclick={() => (mounted = !mounted)}
      >장착 전환</button
    >
    <button id="list-box-reset-events" onclick={() => (events = [])}
      >이벤트 비우기</button
    >
  </div>
  <div class="flex flex-wrap" data-form-spacing="contained">
    <label
      ><input
        id="list-box-disabled"
        type="checkbox"
        bind:checked={disabled}
      />disabled</label
    >
    <label
      ><input
        id="list-box-readonly"
        type="checkbox"
        bind:checked={readonly}
      />readonly</label
    >
    <label
      ><input
        id="list-box-invalid"
        type="checkbox"
        bind:checked={invalid}
      />invalid</label
    >
    <label
      ><input
        id="list-box-warn"
        type="checkbox"
        bind:checked={warn}
      />warn</label
    >
    <label
      ><input
        id="list-box-light"
        type="checkbox"
        bind:checked={light}
      />light</label
    >
    <label
      ><input
        id="list-box-inline"
        type="checkbox"
        bind:checked={inline}
      />inline</label
    >
    <label
      ><input
        id="list-box-wrap"
        type="checkbox"
        bind:checked={wrapOptions}
      />wrapOptions</label
    >
    <label
      ><input
        id="list-box-portal"
        type="checkbox"
        bind:checked={portal}
      />portal</label
    >
    <label
      ><input
        id="list-box-show-beta"
        type="checkbox"
        bind:checked={showBeta}
      />Beta 장착</label
    >
    <label
      ><input
        id="list-box-hide-gamma"
        type="checkbox"
        bind:checked={hiddenGamma}
      />Gamma hidden</label
    >
    <label
      >크기<select id="list-box-size" bind:value={size}
        ><option value={undefined}>기본</option><option value="xs">xs</option
        ><option value="sm">sm</option><option value="lg">lg</option><option
          value="xl">xl</option
        ></select
      ></label
    >
    <label
      >선택 수<select id="list-box-count" bind:value={countMode}
        ><option value="none">undefined</option><option value="0">0</option
        ><option value="1">1</option><option value="3">3</option></select
      ></label
    >
    <label
      >정렬<select id="list-box-align" bind:value={align}
        ><option value="start">start</option><option value="end">end</option
        ></select
      ></label
    >
    <label
      >방향<select id="list-box-direction" bind:value={direction}
        ><option value="bottom">bottom</option><option value="top">top</option
        ></select
      ></label
    >
  </div>
  <div id="list-box-event-parent" use:observeEvents role="group">
    {#if mounted}
      <ListBox
        id="list-box-subject"
        {size}
        type={inline ? "inline" : "default"}
        {open}
        {light}
        {disabled}
        {invalid}
        invalidText="원본 오류 메시지"
        invalidId="list-box-error"
        {warn}
        warnText="원본 경고 메시지"
        warnId="list-box-warning"
        onclick={(event) => note("root-click", event)}
        onkeydown={(event) => note("root-keydown", event)}
      >
        <ListBoxField
          id="list-box-field"
          bind:ref={field}
          {disabled}
          {readonly}
          tabindex="0"
          aria-expanded={open}
          aria-label="조합 필드"
          onclick={(event) => {
            note("field-click", event);
            if (!disabled && !readonly) open = !open;
          }}
          onkeydown={(event) => note("field-keydown", event)}
          onfocus={(event) => note("field-focus", event)}
          onblur={(event) => note("field-blur", event)}
          onmouseover={(event) => note("field-mouseover", event)}
          onmouseenter={(event) => note("field-mouseenter", event)}
          onmouseleave={(event) => note("field-mouseleave", event)}
        >
          <span class="truncate select-none">선택 {active}</span>
          <ListBoxSelection
            id="list-box-selection-native"
            data-native="selection"
            bind:ref={selection}
            {disabled}
            {readonly}
            selectionCount={countMode === "none"
              ? undefined
              : Number(countMode)}
            translateWithId={(id) =>
              id === "clearAll" ? "전체 선택 해제" : "하나 선택 해제"}
            onclear={(event) => {
              note("clear", event.detail, event.detail.type);
              active = "";
            }}
          />
          <ListBoxMenuIcon
            {open}
            translateWithId={(id) =>
              id === "open" ? "목록 열기" : "목록 닫기"}
            data-native="menu-icon"
            onclick={(event) => note("icon-click", event)}
          />
        </ListBoxField>
        <ListBoxMenu
          id="list-box-field"
          bind:ref={menu}
          {portal}
          {open}
          anchor={field}
          {align}
          {direction}
          {wrapOptions}
          {highlightedId}
          aria-label="공용 메뉴"
          onscroll={(event) => note("menu-scroll", event)}
          onmouseleave={(event) => note("menu-mouseleave", event)}
        >
          {#each items as item (item.id)}
            {#if item.id !== "beta" || showBeta}
              <ListBoxMenuItem
                id={`list-item-${item.id}`}
                active={active === item.id}
                disabled={item.disabled}
                hidden={item.id === "gamma" && hiddenGamma}
                onclick={(event) => note(`item-${item.id}-click`, event)}
                onmousedown={(event) =>
                  note(`item-${item.id}-mousedown`, event)}
                onmouseenter={(event) =>
                  note(`item-${item.id}-mouseenter`, event)}
                onmouseleave={(event) =>
                  note(`item-${item.id}-mouseleave`, event)}
                >{item.text}</ListBoxMenuItem
              >
            {/if}
          {/each}
        </ListBoxMenu>
      </ListBox>
    {/if}
  </div>
  <div class="flex flex-col gap-03">
    <h2 class="type-heading-03">독립 MenuItem의 highlighted</h2>
    <button
      id="list-box-standalone-toggle"
      onclick={() => (standaloneHighlighted = !standaloneHighlighted)}
      >독립 강조 전환</button
    >
    <div
      role="listbox"
      aria-label="독립 옵션"
      class="block-size-lg overflow-auto"
    >
      <ListBoxMenuItem
        id="list-box-standalone"
        highlighted={standaloneHighlighted}>독립 항목</ListBoxMenuItem
      >
      <ListBoxMenuItem id="list-box-standalone-second"
        >두 번째 독립 항목</ListBoxMenuItem
      >
    </div>
  </div>
  <output id="list-box-state" class="block wrap-anywhere"
    >{JSON.stringify({
      open,
      active,
      highlightedId,
      field: field?.tagName,
      menu: menu?.tagName,
      selection: selection?.tagName,
      contextRefs,
    })}</output
  >
  <pre
    id="list-box-events"
    class="whitespace-pre-wrap wrap-anywhere">{JSON.stringify(events)}</pre>
</main>
