<script lang="ts">
  import Tag from "graphite-ui/Tag.svelte";
  import TagSet from "graphite-ui/TagSet.svelte";
  import SelectableTag from "graphite-ui/SelectableTag.svelte";
  import TagSkeleton from "graphite-ui/TagSkeleton.svelte";
  import TooltipDefinition from "graphite-ui/TooltipDefinition.svelte";
  import Star from "carbon-icons-svelte/lib/Star.svelte";
  import type { TagSize, TagType } from "graphite-ui/tag-styles.js";
  import TagSetProbe from "./TagSetProbe.svelte";
  import TagDefinitionModal from "./TagDefinitionModal.svelte";
  const types: TagType[] = [
    "red",
    "magenta",
    "purple",
    "blue",
    "cyan",
    "teal",
    "green",
    "gray",
    "cool-gray",
    "warm-gray",
    "high-contrast",
    "outline",
  ];
  let selected = $state(false),
    selectedDisabled = $state(false),
    filterDisabled = $state(false),
    closeCount = $state(0),
    labelClicks = $state(0),
    plainClicks = $state(0);
  let events = $state<{ type: string; detail: unknown }[]>([]);
  function record(type: string, detail: unknown = null) {
    events = [...events, { type, detail }];
  }
  let groupItems = $state(["첫 태그", "둘째 태그", "셋째 태그", "넷째 태그"]);
  let groupSize = $state<TagSize>("default"),
    multiline = $state(true),
    maxVisible = $state(2),
    groupDisabled = $state(false),
    customTooltip = $state(false),
    groupMounted = $state(true);
  let availableWidth = $state("100%"),
    measurementOffset = $state(0),
    gap = $state<number | string>(3);
  let portal = $state(false),
    clickToOpen = $state(false),
    direction = $state<"top" | "bottom">("bottom"),
    align = $state<"start" | "center" | "end">("center"),
    open = $state(false),
    tooltipMounted = $state(true);
  let trigger: HTMLButtonElement | null = $state(null),
    tagRef: HTMLAnchorElement | HTMLButtonElement | HTMLDivElement | null =
      $state(null);
</script>

<div data-form-spacing="compact">
  <h2 class="type-heading-03">Tag 전체 계약</h2>
  <div class="flex flex-wrap gap-03" data-testid="tag-colors">
    {#each types as type (type)}<Tag {type} data-testid={`color-${type}`}
        >{type}</Tag
      >{/each}
  </div>
  <div class="flex flex-wrap gap-03 items-center">
    {#each ["sm", "default", "lg"] as size (size)}<Tag
        size={size as TagSize}
        data-testid={`size-${size}`}>{size}</Tag
      ><TagSkeleton
        size={size as TagSize}
        data-testid={`skeleton-${size}`}
      />{/each}
    <Tag data-testid="plain-tag" onclick={() => plainClicks++}>일반 분류</Tag>
    <Tag
      interactive
      data-testid="button-tag"
      bind:ref={tagRef}
      onclick={() => record("interactive")}>실행 태그</Tag
    >
    <Tag href="#tag-destination" target="_blank" data-testid="link-tag"
      >링크 태그</Tag
    >
    <Tag
      href="#tag-destination"
      target="_blank"
      rel="external"
      data-testid="rel-tag">사용자 rel</Tag
    >
    <Tag
      href="#tag-destination"
      disabled
      data-testid="disabled-link"
      onclick={() => record("disabled-link")}>비활성 링크</Tag
    >
    <Tag icon={Star} size="sm" data-testid="icon-small">작은 태그</Tag>
    <SelectableTag size="lg" data-testid="selectable-large"
      >큰 선택</SelectableTag
    >
    <Tag icon={Star} data-testid="icon-tag">컴포넌트 아이콘</Tag>
    <Tag data-testid="slot-tag"
      >{#snippet iconChildren()}<Star
          data-testid="slot-icon"
        />{/snippet}snippet 아이콘</Tag
    >
    <Tag skeleton size="lg" data-testid="skeleton-branch" />
  </div>
  <label
    ><input type="checkbox" bind:checked={filterDisabled} />필터 비활성</label
  >
  <Tag
    filter
    inline
    title="예시 필터 해제"
    disabled={filterDisabled}
    data-testid="filter-tag"
    onclick={() => labelClicks++}
    onclose={() => {
      closeCount++;
      record("close");
    }}
  >
    {#snippet children({ props })}<span
        data-testid="filter-slot-class"
        data-class={props.class}>배송 지역</span
      >{/snippet}
  </Tag>
  <div class="flex gap-03">
    <Tag maxWidth="8rem" data-testid="truncated-tag"
      >아주 긴 읽기 전용 태그 전체 문구를 확인합니다</Tag
    >
    <Tag
      filter
      title="긴 필터 해제"
      maxWidth="8rem"
      data-testid="truncated-filter"
      >아주 긴 필터 태그 전체 문구를 확인합니다</Tag
    >
    <Tag interactive maxWidth="8rem" data-testid="truncated-button"
      >아주 긴 버튼 태그 전체 문구를 확인합니다</Tag
    >
  </div>
  <label
    ><input type="checkbox" bind:checked={selectedDisabled} />선택 비활성</label
  >
  <SelectableTag
    bind:selected
    disabled={selectedDisabled}
    data-testid="selectable-tag"
    icon={Star}
    onchange={(event) => record("selected", event.detail)}
    onclick={() => record("selectable-click", selected)}
    >선택 태그</SelectableTag
  >
  <SelectableTag size="sm" data-testid="selectable-small"
    >{#snippet iconChildren()}<Star />{/snippet}작은 선택</SelectableTag
  >
  <h2 class="type-heading-03">TagSet</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    <label
      >그룹 크기<select aria-label="그룹 크기" bind:value={groupSize}
        ><option>sm</option><option>default</option><option>lg</option></select
      ></label
    >
    <label
      >최대 표시<input
        aria-label="최대 표시"
        type="number"
        bind:value={maxVisible}
      /></label
    >
    <label><input type="checkbox" bind:checked={multiline} />여러 줄</label>
    <label
      ><input type="checkbox" bind:checked={groupDisabled} />그룹 첫 항목 비활성</label
    >
    <label
      ><input type="checkbox" bind:checked={customTooltip} />초과 설명 snippet</label
    >
    <label><input type="checkbox" bind:checked={groupMounted} />그룹 표시</label
    >
    <label
      >그룹 너비<select aria-label="그룹 너비" bind:value={availableWidth}
        ><option>100%</option><option>12rem</option><option>24rem</option
        ></select
      ></label
    >
    <label
      >측정 제외 너비<input
        aria-label="측정 제외 너비"
        type="number"
        bind:value={measurementOffset}
      /></label
    >
    <label
      >그룹 간격<select aria-label="그룹 간격" bind:value={gap}
        ><option value={3}>3</option><option value={5}>5</option><option
          value="1rem">1rem</option
        ></select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-03">
    <button onclick={() => (groupItems = [...groupItems].reverse())}
      >태그 역순</button
    >
    <button
      onclick={() =>
        (groupItems = [...groupItems, `추가 태그 ${groupItems.length}`])}
      >태그 추가</button
    >
    <button onclick={() => (groupItems = groupItems.slice(1))}
      >첫 태그 제거</button
    >
  </div>
  <div style:inline-size={availableWidth}>
    {#if groupMounted}<TagSet
        size={groupSize}
        {maxVisible}
        {multiline}
        {measurementOffset}
        gap={gap as 3 | string}
        data-testid="tag-set"
        onclickOverflow={(event) => record(event.type, event.detail)}
        onoverflowChange={(event) => record(event.type, event.detail)}
        oncloseTag={(event) => {
          record(event.type, {
            label: event.detail.tag.label,
            index: event.detail.index,
            size: event.detail.tag.size,
            disabled: event.detail.tag.disabled,
          });
        }}
      >
        {#each groupItems as label, index (label)}<Tag
            filter
            title={`${label} 닫기`}
            disabled={index === 0 && groupDisabled}
            data-label={label}>{label}</Tag
          >{/each}
        <Tag size="sm" data-label="개별 크기">개별 크기</Tag>
        <TagSetProbe />
        {#snippet overflowTooltip({ tags, count })}{#if customTooltip}<strong
              >숨김 {count}: {tags.map((tag) => tag.label).join(" / ")}</strong
            >{:else}{tags.map((tag) => tag.label).join(", ")}{/if}{/snippet}
      </TagSet>{/if}
  </div>
  <h2 class="type-heading-03">TooltipDefinition</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    <label><input type="checkbox" bind:checked={portal} />포털</label>
    <label><input type="checkbox" bind:checked={clickToOpen} />클릭 열기</label>
    <label
      ><input type="checkbox" bind:checked={tooltipMounted} />설명 표시</label
    >
    <label
      >설명 방향<select aria-label="설명 방향" bind:value={direction}
        ><option>top</option><option>bottom</option></select
      ></label
    >
    <label
      >설명 정렬<select aria-label="설명 정렬" bind:value={align}
        ><option>start</option><option>center</option><option>end</option
        ></select
      ></label
    >
    <button onclick={() => (open = !open)}>외부 열림 전환</button>
  </div>
  <div class="flex justify-center py-08">
    {#if tooltipMounted}<TooltipDefinition
        id="definition-preview"
        bind:open
        bind:ref={trigger}
        portalTooltip={portal}
        {clickToOpen}
        {direction}
        {align}
        enterDelayMs={80}
        leaveDelayMs={100}
        tooltipText="용어를 설명하는 짧은 문장입니다."
        data-testid="definition"
        onopen={(event) => record(event.type, event.detail)}
        onclose={(event) => record(event.type, event.detail)}
        onclick={() => record("definition-click")}
        onfocus={() => record("definition-focus")}
      >
        용어 정의
      </TooltipDefinition>{/if}
  </div>
  <TagDefinitionModal />
  <pre
    data-testid="tag-state"
    class="type-code-01 whitespace-pre-wrap wrap-anywhere">{JSON.stringify({
      selected,
      closeCount,
      labelClicks,
      plainClicks,
      open,
      tagRef: tagRef?.tagName,
      tooltipRef: trigger?.tagName,
    })}</pre>
  <pre
    data-testid="tag-events"
    class="type-code-01 whitespace-pre-wrap wrap-anywhere">{JSON.stringify(
      events,
    )}</pre>
</div>
