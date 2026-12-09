<script lang="ts">
  import ProgressBar from "graphite-ui/ProgressBar.svelte";
  import Button from "graphite-ui/Button.svelte";

  let value = $state(40);
  let max = $state(100);
  let valueMode = $state("number");
  let maxMode = $state("number");
  let kind = $state<"default" | "inline" | "indented">("default");
  let status = $state<"active" | "finished" | "error">("active");
  let size = $state<"sm" | "md">("md");
  let hideLabel = $state(false);
  let showHelper = $state(true);
  let showValue = $state(true);
  let customContent = $state(false);
  let mounted = $state(true);
  let id = $state("controlled-progress");
  let eventCount = $state(0);
  const currentValue = $derived(
    valueMode === "undefined"
      ? undefined
      : valueMode === "nan"
        ? NaN
        : valueMode === "infinity"
          ? Infinity
          : value,
  );
  const currentMax = $derived(
    maxMode === "nan" ? NaN : maxMode === "infinity" ? Infinity : max,
  );
  const helperText = $derived(
    !showHelper
      ? ""
      : status === "error"
        ? "파일 형식을 확인하고 다시 시도하세요."
        : status === "finished"
          ? "모든 파일을 보냈습니다."
          : "파일을 보내고 있습니다.",
  );
  const valueText = $derived(showValue ? `${value} / ${max}개` : " ");
</script>

<div class="flex flex-col gap-09">
  <section class="flex flex-col gap-05" aria-label="ProgressBar 조작">
    <h2 class="type-heading-02">ProgressBar 전체 계약</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="flex items-center gap-03 type-label-01">
        배치
        <select
          aria-label="진행 배치"
          bind:value={kind}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        >
          <option value="default">default</option><option value="inline"
            >inline</option
          ><option value="indented">indented</option>
        </select>
      </label>
      <label class="flex items-center gap-03 type-label-01">
        상태
        <select
          aria-label="진행 상태"
          bind:value={status}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        >
          <option value="active">active</option><option value="finished"
            >finished</option
          ><option value="error">error</option>
        </select>
      </label>
      <label class="flex items-center gap-03 type-label-01">
        크기
        <select
          aria-label="진행 크기"
          bind:value={size}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        >
          <option value="md">md</option><option value="sm">sm</option>
        </select>
      </label>
      <label class="flex items-center gap-03 type-label-01">
        값 유형
        <select
          aria-label="진행 값 유형"
          bind:value={valueMode}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        >
          <option value="number">number</option><option value="undefined"
            >undefined</option
          ><option value="nan">NaN</option><option value="infinity"
            >Infinity</option
          >
        </select>
      </label>
      <label class="flex items-center gap-03 type-label-01">
        최댓값 유형
        <select
          aria-label="진행 최댓값 유형"
          bind:value={maxMode}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        >
          <option value="number">number</option><option value="nan">NaN</option
          ><option value="infinity">Infinity</option>
        </select>
      </label>
    </div>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="flex items-center gap-03 type-label-01">
        진행 값
        <input
          aria-label="진행 값"
          type="number"
          bind:value
          class="inline-size-2xl bg-field text-text-primary border border-border-strong px-03 py-02"
        />
      </label>
      <label class="flex items-center gap-03 type-label-01">
        진행 최댓값
        <input
          aria-label="진행 최댓값"
          type="number"
          bind:value={max}
          class="inline-size-2xl bg-field text-text-primary border border-border-strong px-03 py-02"
        />
      </label>
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={hideLabel} />라벨 숨김</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={showHelper} />도움말 표시</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={showValue} />값 설명 표시</label
      >
      <label class="flex items-center gap-03 type-label-01"
        ><input type="checkbox" bind:checked={customContent} />사용자 콘텐츠</label
      >
    </div>
    <div class="flex flex-wrap gap-05">
      <Button expressive={true} layout="inline" onclick={() => (value += 25)}
        >진행 25 증가</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (mounted = !mounted)}>마운트 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() =>
          (id =
            id === "controlled-progress"
              ? "renamed-progress"
              : "controlled-progress")}>식별자 전환</Button
      >
    </div>
    <output data-testid="progress-events">포인터 이벤트 {eventCount}회</output>
    <div data-testid="controlled-progress">
      {#if mounted}
        <ProgressBar
          value={currentValue}
          max={currentMax}
          {kind}
          {status}
          {size}
          {hideLabel}
          {helperText}
          {valueText}
          {id}
          labelText="파일 전송"
          errorText="전송 오류"
          finishedText="전송 완료"
          class="progress-custom-class"
          data-custom="forwarded"
          style="--progress-preview-marker:ready"
          onclick={() => eventCount++}
          labelChildren={customContent ? customLabel : undefined}
          valueChildren={customContent ? customValue : undefined}
        />
      {/if}
    </div>
  </section>
  <section class="flex flex-col gap-07" aria-label="ProgressBar 상태 비교">
    <h2 class="type-heading-02">배치와 상태</h2>
    {#each ["default", "inline", "indented"] as layout (layout)}
      <div class="flex flex-col gap-05" data-testid={`progress-${layout}`}>
        {#each ["active", "finished", "error"] as state (state)}
          <ProgressBar
            value={40}
            kind={layout as typeof kind}
            status={state as typeof status}
            labelText={`${layout} ${state}`}
            helperText="진행 상태 설명"
            valueText="40%"
          />
        {/each}
      </div>
    {/each}
    <ProgressBar
      data-testid="long-progress"
      value={65}
      labelText="이름이 매우 긴 작업의 진행 상태를 나타내는 라벨이며 좁은 화면에서 말줄임을 확인합니다"
      helperText="이 도움말은 여러 줄로 표시되어도 전체 내용을 읽을 수 있습니다. 시간이 오래 걸리는 작업의 현재 처리 상황과 다음에 할 수 있는 일을 설명합니다."
    />
    <ProgressBar data-testid="default-progress" labelText="기본 불확정 진행" />
    <ProgressBar
      data-testid="initial-finished"
      value={12}
      status="finished"
      labelText="이미 끝난 작업"
    />
    <ProgressBar
      data-testid="initial-error"
      value={12}
      status="error"
      labelText="이미 실패한 작업"
    />
  </section>
</div>

{#snippet customLabel()}<strong data-testid="progress-label-snippet"
    >사용자 작업 이름</strong
  >{/snippet}
{#snippet customValue()}<strong data-testid="progress-value-snippet"
    >{value}개 전송</strong
  >{/snippet}
