<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import Tabs from "graphite-ui/Tabs.svelte";
  import TabsVertical from "graphite-ui/TabsVertical.svelte";
  import Tab from "graphite-ui/Tab.svelte";
  import TabContent from "graphite-ui/TabContent.svelte";
  import TabsSkeleton from "graphite-ui/TabsSkeleton.svelte";
  import TabsVerticalSkeleton from "graphite-ui/TabsVerticalSkeleton.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import Search from "carbon-icons-svelte/lib/Search.svelte";
  import Settings from "carbon-icons-svelte/lib/Settings.svelte";
  import type { TabState, TabsSize } from "graphite-ui/tabs.js";

  const initialTabs = [
    { id: "alpha", label: "기본 개요", disabled: false },
    { id: "beta", label: "추가 정보", disabled: false },
    { id: "gamma", label: "사용할 수 없는 탭", disabled: true },
    {
      id: "delta",
      label: "길이가 긴 제목도 너비 안에서 정렬되는 설정 탭",
      disabled: false,
    },
  ];
  let items = $state([...initialTabs]);
  let selected = $state(0);
  let selectedId = $state<string | undefined>("tab-alpha");
  let activation = $state<"automatic" | "manual">("automatic");
  let type = $state<"default" | "container">("default");
  let fullWidth = $state(false);
  let autoWidth = $state(false);
  let dismissible = $state(false);
  let tall = $state(false);
  let showIcon = $state(false);
  let flush = $state(false);
  let size = $state<TabsSize | undefined>();
  let tabRefs = $state<Record<string, HTMLAnchorElement | null>>({
    alpha: null,
    beta: null,
    gamma: null,
    delta: null,
    extra: null,
  });
  let changes = $state<number[]>([]);
  let dismissed = $state<TabState[]>([]);
  let tabClicks = $state(0);
  let rootClicks = $state(0);
  let panelMounts = $state<Record<string, number>>({});
  let panelDestroys = $state<Record<string, number>>({});
  let verticalSelected = $state(0);
  let verticalId = $state<string | undefined>("vertical-alpha");
  let verticalSize = $state<TabsSize>("xl");
  let iconSize = $state<"default" | "lg">("default");
  let iconType = $state<"default" | "container">("default");
  let skeletonCount = $state(4);
  let skeletonClicks = $state(0);
  let overflowSelected = $state(0);
  let linkSelected = $state(0);
  const overflowItems = Array.from(
    { length: 12 },
    (_, index) => `스크롤 활동 정보 ${index + 1}`,
  );
  const sizeSteps: (TabsSize | undefined)[] = [
    undefined,
    "sm",
    "md",
    "lg",
    "xl",
  ];
  function nextSize() {
    size = sizeSteps[(sizeSteps.indexOf(size) + 1) % sizeSteps.length];
  }
  function trackPanel(_node: HTMLElement, id: string) {
    panelMounts = { ...panelMounts, [id]: (panelMounts[id] ?? 0) + 1 };
    return {
      destroy() {
        panelDestroys = {
          ...panelDestroys,
          [id]: (panelDestroys[id] ?? 0) + 1,
        };
      },
    };
  }
  function dismiss(event: CustomEvent<TabState>) {
    dismissed = [...dismissed, event.detail];
    items = items.filter((item) => `tab-${item.id}` !== event.detail.id);
  }
</script>

{#snippet secondaryDelta()}<span data-testid="secondary-snippet"
    >보조 snippet</span
  >{/snippet}

<div class="flex min-inline-0 flex-col gap-09 [&_output]:wrap-anywhere">
  <section
    aria-label="Tabs 전체 계약"
    class="flex min-inline-0 flex-col gap-05"
  >
    <h2 class="type-heading-02">Tabs</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          activation = activation === "automatic" ? "manual" : "automatic";
        }}>활성 방식 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          type = type === "default" ? "container" : "default";
        }}>종류 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          fullWidth = !fullWidth;
        }}>전체 너비 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          autoWidth = !autoWidth;
        }}>자동 너비 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          dismissible = !dismissible;
        }}>닫기 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          tall = !tall;
        }}>보조 문구 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          showIcon = !showIcon;
        }}>탭 아이콘 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={nextSize}
        >탭 크기 순환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          flush = !flush;
        }}>패널 Flush 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          selectedId = "tab-beta";
        }}>외부 beta 선택</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          selectedId = undefined;
          selected = 3;
        }}>인덱스 선택</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          selectedId = "tab-alpha";
        }}>ID 선택 복원</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          selectedId = "tab-missing";
        }}>없는 ID 선택</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          selected = 0;
        }}>ID 유지 인덱스 변경</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          items = [];
        }}>전체 탭 제거</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          items = [...items].reverse();
        }}>순서 뒤집기</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          items = items.some((item) => item.id === "extra")
            ? items.filter((item) => item.id !== "extra")
            : [{ id: "extra", label: "새 첫 탭", disabled: false }, ...items];
        }}>앞에 추가 제거</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          items = items.map((item) =>
            item.id === "gamma" ? { ...item, disabled: !item.disabled } : item,
          );
        }}>비활성 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          items = [...initialTabs];
          selectedId = "tab-alpha";
        }}>탭 복원</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => tabRefs.alpha?.focus()}>탭 ref 포커스</Button
      >
    </div>
    <div class="min-inline-0" data-testid="main-group">
      <Tabs
        bind:selected
        bind:selectedId
        {activation}
        {type}
        {fullWidth}
        {autoWidth}
        {dismissible}
        {size}
        data-testid="main-tabs"
        title="탭 네이티브 속성"
        aria-label="독립 탭 조작"
        onchange={(event) => {
          changes = [...changes, event.detail];
        }}
        ondismiss={dismiss}
        onclick={() => {
          rootClicks++;
        }}
      >
        {#each items as item (item.id)}
          <Tab
            id={`tab-${item.id}`}
            label={item.label}
            disabled={item.disabled}
            icon={showIcon ? Settings : undefined}
            secondaryLabel={tall && item.id === "beta" ? "보조 설명" : ""}
            bind:ref={tabRefs[item.id]}
            secondaryChildren={tall && item.id === "delta"
              ? secondaryDelta
              : undefined}
            data-testid={`tab-item-${item.id}`}
            title={`항목 ${item.id}`}
            onclick={() => {
              tabClicks++;
            }}
          >
            {#snippet children({ selected: active })}<span
                data-active={active}
                data-testid={`tab-label-${item.id}`}>{item.label}</span
              >{/snippet}
          </Tab>
        {/each}
        {#snippet content()}
          {#each items as item (item.id)}
            <TabContent
              id={`panel-${item.id}`}
              lazy={item.id === "beta"}
              unmountOnHide={item.id === "delta"}
              {flush}
              data-testid={`panel-${item.id}`}
              tabindex={0}
              title={`패널 ${item.id}`}
            >
              <div use:trackPanel={item.id} class="flex flex-col gap-03">
                <p>{item.label} 내용입니다.</p>
                <label for={`panel-input-${item.id}`}>패널 입력 {item.id}</label
                ><input
                  id={`panel-input-${item.id}`}
                  class="border border-border-strong bg-field p-03 text-text-primary"
                  value={item.id}
                />
              </div>
            </TabContent>
          {/each}
        {/snippet}
      </Tabs>
    </div>
    <output data-testid="tabs-state"
      >{JSON.stringify({
        selected,
        selectedId,
        activation,
        type,
        size,
      })}</output
    >
    <output data-testid="tabs-changes">{JSON.stringify(changes)}</output>
    <output data-testid="tabs-dismissed">{JSON.stringify(dismissed)}</output>
    <output data-testid="tabs-events"
      >tab {tabClicks} / root {rootClicks}</output
    >
    <output data-testid="panel-lifecycle"
      >{JSON.stringify({
        mounts: panelMounts,
        destroys: panelDestroys,
      })}</output
    >
  </section>

  <section
    aria-label="Tabs 수평 스크롤"
    class="flex min-inline-0 flex-col gap-05"
  >
    <h2 class="type-heading-02">넘치는 탭</h2>
    <div class="min-inline-0" data-testid="overflow-group">
      <Tabs bind:selected={overflowSelected} data-testid="overflow-tabs"
        >{#each overflowItems as label, index (label)}<Tab
            id={`overflow-${index}`}
            {label}
          />{/each}</Tabs
      >
    </div>
    <output data-testid="overflow-state">{overflowSelected}</output>
  </section>

  <section
    aria-label="아이콘 탭과 Tooltip"
    class="flex min-inline-0 flex-col gap-05"
  >
    <h2 class="type-heading-02">아이콘 전용</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          iconSize = iconSize === "default" ? "lg" : "default";
        }}>아이콘 크기 전환</Button
      ><Button
        expressive={true}
        layout="inline"
        onclick={() => {
          iconType = iconType === "default" ? "container" : "default";
        }}>아이콘 종류 전환</Button
      >
    </div>
    <div data-testid="icon-group">
      <Tabs iconOnly {iconSize} type={iconType} data-testid="icon-tabs"
        ><Tab id="icon-search" label="찾기" icon={Search} /><Tab
          id="icon-add"
          label="추가"
          icon={Add}
          tooltipDirection="top"
          tooltipAlignment="start"><Add data-testid="custom-tab-icon" /></Tab
        ><Tab id="icon-settings" label="설정" icon={Settings} disabled /></Tabs
      >
    </div>
  </section>

  <section aria-label="탭 링크" class="flex min-inline-0 flex-col gap-05">
    <h2 class="type-heading-02">링크와 기본 선택</h2>
    <div>
      <Tabs bind:selected={linkSelected} data-testid="link-tabs">
        <Tab id="link-default" label="기본 선택" />
        <Tab
          id="link-native"
          label="페이지 위치 이동"
          href="#tabs-link-target"
        />
      </Tabs>
    </div>
    <div id="tabs-link-target" data-testid="link-target">이동 대상</div>
    <output data-testid="link-state">{linkSelected}</output>
  </section>

  <section aria-label="세로 탭" class="flex min-inline-0 flex-col gap-05">
    <h2 class="type-heading-02">TabsVertical</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          verticalSize =
            verticalSize === "xl"
              ? "sm"
              : verticalSize === "sm"
                ? "md"
                : verticalSize === "md"
                  ? "lg"
                  : "xl";
        }}>세로 크기 순환</Button
      ><Button
        expressive={true}
        layout="inline"
        onclick={() => {
          verticalId = "vertical-delta";
        }}>세로 외부 선택</Button
      >
    </div>
    <div class="min-inline-0" data-testid="vertical-group">
      <TabsVertical
        bind:selected={verticalSelected}
        bind:selectedId={verticalId}
        {activation}
        size={verticalSize}
        data-testid="vertical-tabs"
        aria-label="세로 탭 조작"
        >{#each initialTabs as item (item.id)}<Tab
            id={`vertical-${item.id}`}
            label={item.label}
            disabled={item.disabled}
            icon={Settings}
          />{/each}{#snippet content()}{#each initialTabs as item (item.id)}<TabContent
              id={`vertical-panel-${item.id}`}
              data-testid={`vertical-panel-${item.id}`}
              ><p>{item.label} 세로 패널</p></TabContent
            >{/each}{/snippet}</TabsVertical
      >
    </div>
    <output data-testid="vertical-state"
      >{JSON.stringify({
        selected: verticalSelected,
        selectedId: verticalId,
        size: verticalSize,
      })}</output
    >
  </section>

  <section aria-label="Tabs Skeleton" class="flex min-inline-0 flex-col gap-05">
    <h2 class="type-heading-02">Skeleton</h2>
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        skeletonCount = skeletonCount === 4 ? 2 : 4;
      }}>Skeleton 개수 전환</Button
    >
    <TabsSkeleton
      count={skeletonCount}
      {type}
      {size}
      data-testid="tabs-skeleton"
      title="탭 로딩"
      onclick={() => {
        skeletonClicks++;
      }}
    />
    <TabsVerticalSkeleton
      count={skeletonCount}
      data-testid="vertical-skeleton"
      title="세로 탭 로딩"
    />
    <output data-testid="skeleton-events">{skeletonClicks}</output>
  </section>
</div>
