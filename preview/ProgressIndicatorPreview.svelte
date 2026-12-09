<script lang="ts">
  import ProgressIndicator from "graphite-ui/ProgressIndicator.svelte";
  import ProgressStep from "graphite-ui/ProgressStep.svelte";
  import ProgressIndicatorSkeleton from "graphite-ui/ProgressIndicatorSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";

  const initialSteps = [
    {
      id: "step-a",
      label: "정보 입력",
      complete: true,
      disabled: false,
      invalid: false,
    },
    {
      id: "step-b",
      label: "내용 확인",
      complete: true,
      disabled: false,
      invalid: false,
    },
    {
      id: "step-c",
      label: "아주 긴 단계 이름을 끝까지 확인하는 항목",
      complete: false,
      disabled: false,
      invalid: true,
    },
    {
      id: "step-d",
      label: "완료 안내",
      complete: true,
      disabled: true,
      invalid: false,
    },
  ];
  let steps = $state(initialSteps.map((step) => ({ ...step })));
  let currentIndex = $state(1);
  let selectedId = $state<string | undefined>(undefined);
  let currentById = $state<Record<string, boolean>>({
    "step-a": false,
    "step-b": false,
    "step-c": false,
    "step-d": false,
  });
  let vertical = $state(false);
  let spaceEqually = $state(false);
  let preventChangeOnClick = $state(false);
  let allDisabled = $state(false);
  let customContent = $state(false);
  let secondaryLabel = $state(true);
  let mounted = $state(true);
  let generation = $state(0);
  let extraCount = 0;
  let requestedId = $state("step-c");
  let changes = $state<number[]>([]);
  let stepClicks = $state<string[]>([]);
  let rootClicks = $state(0);
  let keydowns = $state(0);
  let focuses = $state(0);
  let blurs = $state(0);
  let enters = $state(0);
  let leaves = $state(0);
  let overs = $state(0);
  let skeletonCount = $state(4);
  let skeletonClicks = $state(0);
  let standaloneCurrent = $state(true);
  let standaloneClicks = $state(0);

  function reset() {
    generation += 1;
    steps = initialSteps.map((step) => ({ ...step }));
    currentIndex = 1;
    selectedId = undefined;
    currentById = {
      "step-a": false,
      "step-b": false,
      "step-c": false,
      "step-d": false,
    };
    changes = [];
    stepClicks = [];
    rootClicks = 0;
    keydowns = 0;
    focuses = 0;
    blurs = 0;
    enters = 0;
    leaves = 0;
    overs = 0;
    allDisabled = false;
    customContent = false;
    preventChangeOnClick = false;
    vertical = false;
    spaceEqually = false;
    mounted = true;
  }
  function prepend() {
    const id = `step-extra-${++extraCount}`;
    currentById[id] = false;
    steps = [
      {
        id,
        label: "추가 단계",
        complete: true,
        disabled: false,
        invalid: false,
      },
      ...steps,
    ];
  }
  function removeSelected() {
    const id = steps.find((step) => currentById[step.id])?.id;
    steps = steps.filter((step) => step.id !== id);
  }
</script>

<div class="flex flex-col gap-09">
  <section class="flex flex-col gap-05" aria-label="ProgressIndicator 조작">
    <h2 class="type-heading-02">ProgressIndicator 전체 계약</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="flex items-center gap-03 type-label-01">
        현재 인덱스
        <input
          aria-label="단계 현재 인덱스"
          type="number"
          bind:value={currentIndex}
          class="inline-size-2xl bg-field text-text-primary border border-border-strong px-03 py-02"
        />
      </label>
      <label class="flex items-center gap-03 type-label-01">
        선택할 ID
        <input
          aria-label="선택할 단계 ID"
          bind:value={requestedId}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        />
      </label>
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={vertical} />세로 단계</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={spaceEqually} />동일 간격 단계</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={preventChangeOnClick} />클릭 선택
        방지</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={allDisabled} />모든 단계 비활성</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={customContent} />단계 사용자
        콘텐츠</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={secondaryLabel} />단계 보조 라벨</label
      >
    </div>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selectedId = requestedId)}>ID로 단계 선택</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selectedId = undefined)}>인덱스 선택으로 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={prepend}
        >맨 앞에 단계 추가</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (steps = steps.filter((step) => step.id !== "step-a"))}
        >첫 단계 제거</Button
      >
      <Button expressive={true} layout="inline" onclick={removeSelected}
        >선택 단계 제거</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (steps = [...steps].reverse())}>단계 순서 반전</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (steps = [])}
        >모든 단계 제거</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (mounted = !mounted)}>단계 마운트 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={reset}
        >단계 초기화</Button
      >
    </div>
    <div data-form-spacing="compact" class="flex flex-wrap">
      {#each steps as step (step.id)}
        <fieldset class="border border-border-subtle p-03">
          <legend class="type-label-01">{step.id}</legend>
          <div class="flex flex-wrap gap-03">
            <label class="flex items-center gap-02 type-label-01"
              ><input
                type="checkbox"
                aria-label={`${step.id} 완료`}
                bind:checked={step.complete}
              />완료</label
            >
            <label class="flex items-center gap-02 type-label-01"
              ><input
                type="checkbox"
                aria-label={`${step.id} 비활성`}
                bind:checked={step.disabled}
              />비활성</label
            >
            <label class="flex items-center gap-02 type-label-01"
              ><input
                type="checkbox"
                aria-label={`${step.id} 오류`}
                bind:checked={step.invalid}
              />오류</label
            >
          </div>
        </fieldset>
      {/each}
    </div>
    <output class="break-all" data-testid="progress-indicator-state"
      >{JSON.stringify({
        currentIndex,
        selectedId: selectedId ?? null,
        currentIds: steps
          .filter((step) => currentById[step.id])
          .map((step) => step.id),
        order: steps.map((step) => step.id),
        changes,
        stepClicks,
        rootClicks,
        keydowns,
        focuses,
        blurs,
        enters,
        leaves,
        overs,
      })}</output
    >
    <div class="overflow-x-auto pb-09" data-testid="progress-indicator-scroll">
      {#if mounted}
        {#key generation}
          <ProgressIndicator
            bind:currentIndex
            bind:selectedId
            {vertical}
            {spaceEqually}
            {preventChangeOnClick}
            data-testid="controlled-progress-indicator"
            aria-label="검증용 단계"
            tabindex={-1}
            class="progress-indicator-native-class"
            style="--progress-indicator-preview-marker:ready"
            data-custom="indicator-native"
            onchange={(event) => (changes = [...changes, event.detail])}
            onclick={() => rootClicks++}
          >
            {#each steps as step (step.id)}
              <ProgressStep
                id={step.id}
                bind:current={currentById[step.id]}
                complete={step.complete}
                disabled={allDisabled || step.disabled}
                invalid={step.invalid}
                label={step.label}
                description={`${step.id} 상태 설명`}
                secondaryLabel={step.id === "step-c" && secondaryLabel
                  ? "이 단계는 선택 사항이며 긴 보조 문구도 줄바꿈합니다"
                  : ""}
                class="progress-step-native-class"
                data-step-id={step.id}
                data-custom="step-native"
                style="--progress-step-preview-marker:ready"
                onclick={() => (stepClicks = [...stepClicks, step.id])}
                onkeydown={() => keydowns++}
                onfocus={() => focuses++}
                onblur={() => blurs++}
                onmouseenter={() => enters++}
                onmouseleave={() => leaves++}
                onmouseover={() => overs++}
                children={customContent && step.id === "step-a"
                  ? customLabel
                  : undefined}
                icon={customContent && step.id === "step-b"
                  ? customIcon
                  : undefined}
              />
            {/each}
          </ProgressIndicator>
        {/key}
      {/if}
    </div>
  </section>

  <section class="flex flex-col gap-05" aria-label="독립 단계">
    <h2 class="type-heading-02">부모 문맥 없는 단계</h2>
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (standaloneCurrent = !standaloneCurrent)}
      >독립 현재 상태 전환</Button
    >
    <ul class="m-0 list-none p-0">
      <ProgressStep
        id="standalone-step"
        bind:current={standaloneCurrent}
        complete
        label="독립 단계"
        description="독립 단계 상태 설명"
        onclick={() => standaloneClicks++}
      />
      <ProgressStep
        id="standalone-invalid"
        complete
        invalid
        label="오류 우선 단계"
        description="오류 상태 설명"
      />
      <ProgressStep id="standalone-empty" />
    </ul>
    <output class="break-all" data-testid="standalone-progress-state"
      >{JSON.stringify({
        current: standaloneCurrent,
        clicks: standaloneClicks,
      })}</output
    >
  </section>

  <section class="flex flex-col gap-05" aria-label="단계 Skeleton">
    <h2 class="type-heading-02">ProgressIndicatorSkeleton</h2>
    <label class="flex items-center gap-03 type-label-01">
      Skeleton 단계 수
      <input
        aria-label="Skeleton 단계 수"
        type="number"
        bind:value={skeletonCount}
        class="inline-size-2xl bg-field text-text-primary border border-border-strong px-03 py-02"
      />
    </label>
    <div class="overflow-x-auto pb-05">
      <ProgressIndicatorSkeleton
        {vertical}
        {spaceEqually}
        count={skeletonCount}
        data-testid="controlled-progress-skeleton"
        data-custom="skeleton-native"
        class="progress-skeleton-native-class"
        style="--progress-skeleton-preview-marker:ready"
        onclick={() => skeletonClicks++}
      />
    </div>
    <output data-testid="progress-skeleton-clicks">{skeletonClicks}</output>
    <div class="overflow-x-auto pb-05">
      <ProgressIndicatorSkeleton data-testid="default-progress-skeleton" />
    </div>
  </section>
</div>

{#snippet customLabel({ props }: { props: { class: string } })}
  <strong {...props} data-testid="progress-custom-label"
    >사용자 단계 이름</strong
  >
{/snippet}
{#snippet customIcon({
  complete,
  current,
  invalid,
  description,
}: {
  complete: boolean;
  current: boolean;
  invalid: boolean;
  description: string;
})}
  <CheckmarkFilled
    size={16}
    title={description}
    data-testid="progress-custom-icon"
    data-complete={complete}
    data-current={current}
    data-invalid={invalid}
  />
{/snippet}
