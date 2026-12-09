<script lang="ts">
  import Breadcrumb from "graphite-ui/Breadcrumb.svelte";
  import BreadcrumbItem from "graphite-ui/BreadcrumbItem.svelte";
  import BreadcrumbSkeleton from "graphite-ui/BreadcrumbSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Home from "carbon-icons-svelte/lib/Home.svelte";
  import ChevronRight from "carbon-icons-svelte/lib/ChevronRight.svelte";

  let size = $state<"sm" | "md">("md");
  let direction = $state<"auto" | "horizontal" | "vertical">("auto");
  let separatorMode = $state("slash");
  let noTrailingSlash = $state(false);
  let skeleton = $state(false);
  let count = $state(3);
  let current = $state(true);
  let linkedCurrent = $state(true);
  let currentMode = $state<"auto" | "page" | "step" | "false">("auto");
  let iconMode = $state("none");
  let renamed = $state(false);
  let mounted = $state(true);
  let navClicks = $state(0);
  let itemClicks = $state(0);
  let hoverCount = $state(0);
  let enterCount = $state(0);
  let leaveCount = $state(0);
  const separators = {
    slash: "/",
    arrow: "›",
    pipe: "|",
    quote: '"',
    backslash: "\\",
    empty: "",
  };
  const separator = $derived(
    separatorMode === "icon"
      ? ChevronRight
      : separators[separatorMode as keyof typeof separators],
  );
  const orientation = $derived(direction === "auto" ? undefined : direction);
  const ariaCurrent = $derived(
    currentMode === "auto" ? undefined : currentMode,
  );
</script>

<div class="flex flex-col gap-09">
  <section class="flex flex-col gap-05" aria-label="Breadcrumb 조작">
    <h2 class="type-heading-02">Breadcrumb 전체 계약</h2>
    <div data-form-spacing="compact">
      <label class="flex items-center gap-03 type-label-01"
        >크기
        <select
          aria-label="경로 크기"
          bind:value={size}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
          ><option value="md">md</option><option value="sm">sm</option></select
        >
      </label>
      <label class="flex items-center gap-03 type-label-01"
        >배치
        <select
          aria-label="경로 배치"
          bind:value={direction}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
          ><option value="auto">auto</option><option value="horizontal"
            >horizontal</option
          ><option value="vertical">vertical</option></select
        >
      </label>
      <label class="flex items-center gap-03 type-label-01"
        >구분자
        <select
          aria-label="경로 구분자"
          bind:value={separatorMode}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
          ><option value="slash">/</option><option value="arrow">›</option
          ><option value="pipe">|</option><option value="quote">따옴표</option
          ><option value="backslash">역슬래시</option><option value="empty"
            >없음</option
          ><option value="icon">컴포넌트</option></select
        >
      </label>
      <label class="flex items-center gap-03 type-label-01"
        >아이콘
        <select
          aria-label="경로 아이콘"
          bind:value={iconMode}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
          ><option value="none">없음</option><option value="component"
            >컴포넌트</option
          ><option value="snippet">snippet</option></select
        >
      </label>
      <label class="flex items-center gap-03 type-label-01"
        >현재 위치 속성
        <select
          aria-label="현재 위치 속성"
          bind:value={currentMode}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
          ><option value="auto">자동</option><option value="page">page</option
          ><option value="step">step</option><option value="false">false</option
          ></select
        >
      </label>
      <label class="flex items-center gap-03 type-label-01"
        >Skeleton 개수
        <input
          aria-label="경로 Skeleton 개수"
          type="number"
          bind:value={count}
          class="inline-size-2xl bg-field text-text-primary border border-border-strong px-03 py-02"
        />
      </label>
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={noTrailingSlash} />마지막 구분자
        숨김</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={skeleton} />Skeleton 전환</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={current} />현재 페이지</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={linkedCurrent} />현재 페이지 링크</label
      >
    </div>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (renamed = !renamed)}>탐색 이름 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (mounted = !mounted)}>경로 마운트 전환</Button
      >
    </div>
    <output class="break-all" data-testid="breadcrumb-events"
      >{JSON.stringify({
        navClicks,
        itemClicks,
        hoverCount,
        enterCount,
        leaveCount,
      })}</output
    >
    <div data-testid="controlled-breadcrumb">
      {#if mounted}
        <Breadcrumb
          {size}
          {orientation}
          {separator}
          {noTrailingSlash}
          {skeleton}
          {count}
          labelText={renamed ? "다른 탐색 경로" : "현재 탐색 경로"}
          class="breadcrumb-native-class"
          data-custom="breadcrumb-root"
          style="--breadcrumb-preview-marker:ready"
          onclick={() => navClicks++}
          onmouseover={() => hoverCount++}
          onmouseenter={() => enterCount++}
          onmouseleave={() => leaveCount++}
        >
          <BreadcrumbItem
            href="#breadcrumb-home"
            icon={iconMode === "component" ? Home : undefined}
            iconContent={iconMode === "snippet" ? iconSnippet : undefined}
            data-testid="breadcrumb-home-item"
            data-custom="breadcrumb-item"
            class="breadcrumb-item-native-class"
            onclick={() => itemClicks++}>홈</BreadcrumbItem
          >
          <BreadcrumbItem
            icon={iconMode === "component" ? Home : undefined}
            iconContent={iconMode === "snippet" ? customIconSnippet : undefined}
            data-testid="breadcrumb-custom-item"
          >
            {#snippet children({ props })}<a
                {...props}
                href="#breadcrumb-reports"
                data-testid="breadcrumb-custom-link">운영 보고서</a
              >{/snippet}
          </BreadcrumbItem>
          <BreadcrumbItem
            href={linkedCurrent ? "#breadcrumb-current" : undefined}
            isCurrentPage={current}
            aria-current={ariaCurrent}
            data-testid="breadcrumb-current-item"
          >
            {#snippet children({ props })}{#if props}<span
                  {...props}
                  data-testid="breadcrumb-current-text">현재 문서</span
                >{:else}현재 문서{/if}{/snippet}
          </BreadcrumbItem>
        </Breadcrumb>
      {/if}
    </div>
  </section>

  <section class="flex flex-col gap-07" aria-label="Breadcrumb 방향 비교">
    <h2 class="type-heading-02">자동·고정 방향과 긴 경로</h2>
    {#each [undefined, "horizontal", "vertical"] as layout (layout ?? "auto")}
      <Breadcrumb
        orientation={layout as typeof orientation}
        labelText={`${layout ?? "자동"} 방향 경로`}
        data-testid={`breadcrumb-${layout ?? "auto"}`}
        noTrailingSlash
      >
        <BreadcrumbItem href="#breadcrumb-home" icon={Home}>홈</BreadcrumbItem>
        <BreadcrumbItem href="#breadcrumb-reports">운영 보고서</BreadcrumbItem>
        <BreadcrumbItem isCurrentPage
          >{#snippet children({ props })}<span {...props}>연간 기록</span
            >{/snippet}</BreadcrumbItem
        >
      </Breadcrumb>
    {/each}
    <Breadcrumb
      size="sm"
      labelText="작은 경로"
      noTrailingSlash
      separator={ChevronRight}
      data-testid="breadcrumb-small"
    >
      <BreadcrumbItem href="#breadcrumb-home" icon={Home}>홈</BreadcrumbItem>
      <BreadcrumbItem href="#breadcrumb-reports">운영 보고서</BreadcrumbItem>
      <BreadcrumbItem isCurrentPage
        >{#snippet children({ props })}<span {...props}>연간 기록</span
          >{/snippet}</BreadcrumbItem
      >
    </Breadcrumb>
    <Breadcrumb
      orientation="horizontal"
      labelText="긴 경로"
      data-testid="breadcrumb-long"
      noTrailingSlash
    >
      {#each ["전체 운영 기록", "도시락 배송 내역", "연간 운영 보고서", "분기별 주문 정리", "특별 행사 목록", "최종 결과 확인"] as text, index (text)}
        <BreadcrumbItem href={`#long-${index}`} isCurrentPage={index === 5}
          >{text}</BreadcrumbItem
        >
      {/each}
    </Breadcrumb>
  </section>
  <section class="flex flex-col gap-05" aria-label="사용자 현재 위치 속성">
    <Breadcrumb
      labelText="사용자 현재 위치 속성"
      data-testid="breadcrumb-child-current"
    >
      <BreadcrumbItem>
        {#snippet children({ props })}<a
            {...props}
            aria-current="page"
            href="#breadcrumb-child-current">직접 지정한 현재 위치</a
          >{/snippet}
      </BreadcrumbItem>
    </Breadcrumb>
  </section>
  <section class="flex flex-col gap-05" aria-label="BreadcrumbSkeleton 비교">
    <h2 class="type-heading-02">독립 Skeleton</h2>
    <BreadcrumbSkeleton
      {size}
      {orientation}
      {separator}
      {noTrailingSlash}
      {count}
      data-testid="standalone-breadcrumb-skeleton"
      class="skeleton-native-class"
      data-custom="skeleton"
    />
    <BreadcrumbSkeleton data-testid="default-breadcrumb-skeleton" />
  </section>
</div>

{#snippet iconSnippet()}<span data-testid="breadcrumb-icon-snippet"
    ><Home size={20} /></span
  >{/snippet}
{#snippet customIconSnippet()}<span data-testid="breadcrumb-custom-icon-snippet"
    ><Home size={20} /></span
  >{/snippet}
