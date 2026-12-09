<script lang="ts">
  import PageHeader from "graphite-ui/PageHeader.svelte";
  import Section from "graphite-ui/Section.svelte";
  import Stack from "graphite-ui/Stack.svelte";
  import Tabs from "graphite-ui/Tabs.svelte";
  import Tab from "graphite-ui/Tab.svelte";
  import TabContent from "graphite-ui/TabContent.svelte";
  import Button from "graphite-ui/Button.svelte";
  import ButtonSet from "graphite-ui/ButtonSet.svelte";
  import OriginalPageHeader from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/PageHeader/PageHeader.svelte";
  import OriginalSection from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Heading/Section.svelte";
  import OriginalTabs from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Tabs/Tabs.svelte";
  import OriginalTab from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Tabs/Tab.svelte";
  import OriginalTabContent from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Tabs/TabContent.svelte";
  import OriginalButton from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Button/Button.svelte";
  import OriginalButtonSet from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Button/ButtonSet.svelte";
  import OriginalStack from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Stack/Stack.svelte";
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import type { PageHeaderProps } from "graphite-ui/page-header.js";
  let {
    original = false,
    comparison = false,
  }: { original?: boolean; comparison?: boolean } = $props();
  const HeaderComponent = $derived(original ? OriginalPageHeader : PageHeader);
  const SectionComponent = $derived(original ? OriginalSection : Section);
  const StackComponent = $derived(original ? OriginalStack : Stack);
  const TabsComponent = $derived(original ? OriginalTabs : Tabs);
  const TabComponent = $derived(original ? OriginalTab : Tab);
  const PanelComponent = $derived(original ? OriginalTabContent : TabContent);
  const ActionComponent = $derived(original ? OriginalButton : Button);
  const ActionGroup = $derived(original ? OriginalButtonSet : ButtonSet);
  let size = $state<"default" | "sm">("default");
  let grid = $state<"none" | "grid" | "full-width">("grid");
  let fill = $state<NonNullable<PageHeaderProps["fill"]>>("background");
  let type = $state<"default" | "container">("default");
  let sticky = $state(false);
  let offset = $state<"0" | "3" | "3rem">("0");
  let hideDivider = $state(false);
  let long = $state(false);
  let override = $state(false);
  let reverse = $state(false);
  let mounted = $state(true);
  let ref = $state<HTMLElement | null>(null);
  let selected = $state(0);
  let selectedId = $state<string | undefined>("page-header-tab-alpha");
  let nestedSelected = $state(0);
  let changes = $state<number[]>([]);
  let actionCount = $state(0);
  let headerClicks = $state(0);
  const initialItems = [
    { id: "alpha", label: "업무 개요", disabled: false },
    { id: "beta", label: "추가 정보", disabled: false },
    { id: "gamma", label: "잠긴 탭", disabled: true },
    { id: "delta", label: "상세 설정", disabled: false },
  ];
  const items = $derived(reverse ? [...initialItems].reverse() : initialItems);
  const title = $derived(
    long
      ? "현재 현장 업무를 확인하기 위한 매우 긴 페이지 제목과 상태 정보를 함께 보여 줍니다"
      : "현장 업무 페이지",
  );
  const subtitle = $derived(
    long
      ? "페이지 너비가 달라져도 전체 보조 설명을 읽고 관련 행동과 본문 탭을 사용할 수 있습니다."
      : "현장 업무를 확인합니다.",
  );
</script>

<section data-form-spacing="contained" class="min-inline-0">
  <h2 class="type-heading-03">PageHeader와 본문 Tabs</h2>
  <div data-form-spacing="compact">
    <label class="grid gap-02"
      >제목 크기<select bind:value={size}
        ><option value="default">default</option><option value="sm">sm</option
        ></select
      ></label
    >
    <label class="grid gap-02"
      >헤더 그리드<select bind:value={grid}
        ><option value="none">none</option><option value="grid">grid</option
        ><option value="full-width">full-width</option></select
      ></label
    >
    <label class="grid gap-02"
      >헤더 배경<select bind:value={fill}
        ><option value="background">background</option><option value="layer-01"
          >layer-01</option
        ><option value="layer-02">layer-02</option></select
      ></label
    >
    <label class="grid gap-02"
      >탭 종류<select bind:value={type}
        ><option value="default">default</option><option value="container"
          >container</option
        ></select
      ></label
    >
    <label class="grid gap-02"
      >고정 위치<select bind:value={offset}
        ><option value="0">0</option><option value="3">3</option><option
          value="3rem">3rem</option
        ></select
      ></label
    >
    <label class="flex items-center gap-03"
      ><input type="checkbox" bind:checked={sticky} />제목 고정</label
    >
    <label class="flex items-center gap-03"
      ><input type="checkbox" bind:checked={hideDivider} />구분선 숨기기</label
    >
    <label class="flex items-center gap-03"
      ><input type="checkbox" bind:checked={long} />긴 제목</label
    >
    <label class="flex items-center gap-03"
      ><input type="checkbox" bind:checked={override} />호출자 간격</label
    >
    <div class="flex flex-wrap gap-03" data-control-layout="inline">
      <button
        type="button"
        onclick={() => {
          selectedId = "page-header-tab-delta";
        }}>외부 탭 선택</button
      >
      <button
        type="button"
        onclick={() => {
          reverse = !reverse;
        }}>탭과 본문 순서 변경</button
      >
      <button
        type="button"
        onclick={() => {
          mounted = !mounted;
          if (mounted) ref = null;
        }}>헤더 마운트 전환</button
      >
    </div>
  </div>
  <output data-testid="page-header-state" class="block wrap-anywhere"
    >{JSON.stringify({
      selected,
      selectedId,
      nestedSelected,
      changes,
      actions: actionCount,
      headerClicks,
      ref: ref?.tagName ?? null,
      connected: !!ref?.isConnected,
      mounted,
    })}</output
  >
  <div
    data-testid="page-header-scroll"
    class="relative block-[calc(var(--cds-spacing-13)*3)] min-inline-0 overflow-auto"
  >
    {#if mounted}
      <SectionComponent level={2}>
        <HeaderComponent
          bind:ref
          {title}
          {subtitle}
          {size}
          {fill}
          {sticky}
          {hideDivider}
          eyebrow="도시락 운영"
          eyebrowIcon={Information}
          stickyOffset={offset === "3" ? 3 : offset === "0" ? 0 : "3rem"}
          grid={grid === "none" ? false : grid === "grid" ? true : "full-width"}
          id="page-header-instance"
          data-testid="page-header-instance"
          aria-label="현장 업무 제목"
          style={override
            ? "--ccs-page-header-padding-block:var(--cds-spacing-07);--ccs-page-header-row-gap:var(--cds-spacing-06);--caller-header:kept"
            : "--caller-header:kept"}
          onclick={() => {
            headerClicks++;
          }}
        >
          {#snippet breadcrumb()}<a
              href="#page-header-content"
              data-header-slot="breadcrumb">업무 목록</a
            >{/snippet}
          {#snippet breadcrumbEnd()}<button
              type="button"
              data-header-slot="breadcrumb-end"
              onclick={() => {
                actionCount++;
              }}>경로 행동</button
            >{/snippet}
          {#snippet titleStart()}<Information
              size={20}
              aria-label="제목 정보"
              data-header-slot="title-start"
            />{/snippet}
          {#snippet titleChildren()}<span data-header-slot="title">{title}</span
            >{/snippet}
          {#snippet titleEnd()}<span data-header-slot="title-end">현재</span
            >{/snippet}
          {#snippet description()}<span data-header-slot="description">
              페이지의 목적과 관련 정보를 긴 문장으로 설명합니다. 본문의 탭
              선택과 제목의 행동은 서로 독립적으로 유지합니다.
            </span>{/snippet}
          {#snippet actions()}
            <div data-control-layout="inline" data-header-slot="actions">
              {#if comparison}
                <div class="flex">
                  <button type="button" onclick={() => actionCount++}
                    >보조 행동</button
                  >
                  <button type="button" onclick={() => actionCount++}
                    >주요 행동</button
                  >
                </div>
              {:else}<ActionGroup
                  ><ActionComponent
                    kind="secondary"
                    size="small"
                    onclick={() => {
                      actionCount++;
                    }}>보조 행동</ActionComponent
                  ><ActionComponent
                    size="small"
                    onclick={() => {
                      actionCount++;
                    }}>주요 행동</ActionComponent
                  ></ActionGroup
                >{/if}
            </div>
          {/snippet}
          {#snippet meta()}<StackComponent
              orientation="horizontal"
              gap={3}
              wrap="wrap"
              ><span data-header-slot="meta">상태: 확인 가능</span><span
                >수량: 20</span
              ></StackComponent
            >{/snippet}
          {#snippet tabs()}
            <TabsComponent
              bind:selected
              bind:selectedId
              {type}
              aria-label="페이지 본문"
              onchange={(event: Event) => {
                if (event instanceof CustomEvent)
                  changes.push(Number(event.detail));
              }}
            >
              {#each items as item (item.id)}<TabComponent
                  id={`page-header-tab-${item.id}`}
                  label={item.label}
                  disabled={item.disabled}
                />{/each}
            </TabsComponent>
          {/snippet}
          {#snippet tabsEnd()}<button
              type="button"
              data-header-slot="tabs-end"
              onclick={() => {
                actionCount++;
              }}>탭 옆 행동</button
            >{/snippet}
          {#each items as item (item.id)}
            <PanelComponent
              id={`page-header-panel-${item.id}`}
              data-header-panel={item.id}
            >
              <div
                id={item.id === "alpha" ? "page-header-content" : undefined}
                class="min-block-screen"
              >
                <p>{item.label} 본문</p>
                {#if item.id === "alpha"}
                  <TabsComponent
                    bind:selected={nestedSelected}
                    aria-label="본문 안 별도 탭"
                  >
                    <TabComponent
                      id="page-header-nested-a"
                      label="내부 첫 탭"
                    /><TabComponent
                      id="page-header-nested-b"
                      label="내부 둘째 탭"
                    />
                    {#snippet content()}<PanelComponent
                        id="page-header-nested-panel-a"
                        >내부 첫 본문</PanelComponent
                      ><PanelComponent id="page-header-nested-panel-b"
                        >내부 둘째 본문</PanelComponent
                      >{/snippet}
                  </TabsComponent>
                {/if}
                <button
                  type="button"
                  onclick={() => {
                    actionCount++;
                  }}>본문 행동</button
                >
              </div>
            </PanelComponent>
          {/each}
        </HeaderComponent>
      </SectionComponent>
    {/if}
  </div>
</section>
