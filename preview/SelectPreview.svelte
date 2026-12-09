<script lang="ts">
  import Select from "graphite-ui/Select.svelte";
  import SelectItem from "graphite-ui/SelectItem.svelte";
  import SelectItemGroup from "graphite-ui/SelectItemGroup.svelte";
  import SelectSkeleton from "graphite-ui/SelectSkeleton.svelte";
  import FluidSelectSkeleton from "graphite-ui/FluidSelectSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import SelectFluidContext from "./SelectFluidContext.svelte";

  let selected = $state<string | number | undefined>(20);
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let fluid = $state(false);
  let inline = $state(false);
  let groupDisabled = $state(false);
  let ref = $state<HTMLSelectElement | null>(null);
  let updateCount = $state(0);
  let changeCount = $state(0);
  let inputCount = $state(0);
  let focusCount = $state(0);
  let blurCount = $state(0);
  let keyCount = $state(0);
  let keyBlocked = $state(false);
  let mouseBlocked = $state(false);
  let lastUpdate = $state<string | number | undefined>(undefined);
  let formData = $state("");
  let defaultSelected = $state<string | undefined>(undefined);
  let firstValue = $state("first");
  let defaultUpdates = $state(0);
  let late = $state(false);
  let empty = $state(false);
  let skeletonEvents = $state(0);
  const longMessage =
    "선택한 항목을 확인해 주세요. 긴 오류 설명도 여러 줄로 펼쳐져 전체 내용을 확인할 수 있어야 합니다. ".repeat(
      3,
    );
</script>

<div class="flex flex-col gap-09">
  <section data-form-spacing="contained" aria-label="Select 상태와 이벤트">
    <h2 class="type-heading-02">Select 전체 계약</h2>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (disabled = !disabled)}>비활성 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (readonly = !readonly)}>읽기 전용 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (invalid = !invalid)}>오류 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (warn = !warn)}
        >경고 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (fluid = !fluid)}
        >Fluid 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (inline = !inline)}>Inline 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (groupDisabled = !groupDisabled)}
        >옵션 그룹 비활성 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (selected = 10)}
        >외부 숫자 선택</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selected = "alpha")}>외부 문자 선택</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selected = undefined)}>기본 선택 복구</Button
      >
      <Button expressive={true} layout="inline" onclick={() => ref?.focus()}
        >참조로 포커스</Button
      >
    </div>
    <form
      data-form-spacing="compact"
      onsubmit={(event) => {
        event.preventDefault();
        formData = JSON.stringify([...new FormData(event.currentTarget)]);
      }}
    >
      <Select
        id="controlled-select"
        name="choice"
        labelText="항목 선택"
        helperText="숫자와 문자열 선택"
        invalidText={longMessage}
        warnText="선택 결과를 확인해 주세요."
        readonlyText="선택값을 변경할 수 없습니다."
        bind:selected
        bind:ref
        {disabled}
        {readonly}
        {invalid}
        {warn}
        {fluid}
        {inline}
        required
        data-testid="controlled-select"
        data-custom="native-select"
        onupdate={(event) => {
          updateCount++;
          lastUpdate = event.detail;
        }}
        onchange={() => changeCount++}
        oninput={() => inputCount++}
        onfocus={() => focusCount++}
        onblur={() => blurCount++}
        onkeydown={(event) => {
          keyCount++;
          keyBlocked = event.defaultPrevented;
        }}
        onmousedown={(event) => (mouseBlocked = event.defaultPrevented)}
      >
        <SelectItem value="" text="선택해 주세요" disabled hidden />
        <SelectItemGroup label="숫자 항목" data-testid="number-group">
          <SelectItem
            value={10}
            text="열 개"
            class="number-option"
            style="text-decoration:underline"
          />
          <SelectItem value={20} text="스무 개" />
          <SelectItem value={30} text="선택 불가능한 서른 개" disabled />
        </SelectItemGroup>
        <SelectItemGroup label="문자 항목" disabled={groupDisabled}>
          <SelectItem value="alpha" text="Alpha" />
          <SelectItem value="beta" text="Beta" />
        </SelectItemGroup>
      </Select>
      <div class="flex flex-wrap gap-03">
        <Button expressive={true} layout="inline" type="submit"
          >폼 값 확인</Button
        >
        <Button expressive={true} layout="inline" type="reset">폼 초기화</Button
        >
      </div>
    </form>
    <output class="wrap-anywhere" data-testid="selected"
      >{JSON.stringify({ selected, type: typeof selected })}</output
    >
    <output class="wrap-anywhere" data-testid="events"
      >{JSON.stringify({
        updateCount,
        changeCount,
        inputCount,
        focusCount,
        blurCount,
        keyCount,
        keyBlocked,
        mouseBlocked,
        lastUpdate,
        updateType: typeof lastUpdate,
      })}</output
    >
    <output class="wrap-anywhere" data-testid="select-form-data"
      >{formData}</output
    >
  </section>

  <section
    data-form-spacing="contained"
    aria-label="기본값과 나중에 추가되는 옵션"
  >
    <h2 class="type-heading-02">선택값 동기화</h2>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        onclick={() =>
          (firstValue = firstValue === "first" ? "renamed" : "first")}
        >첫 항목 값 변경</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (late = !late)}
        >지연 항목 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (empty = !empty)}
        >빈 값 항목 전환</Button
      >
    </div>
    <Select
      id="default-select"
      labelText="첫 항목 기본값"
      bind:selected={defaultSelected}
      onupdate={() => defaultUpdates++}
    >
      <SelectItem value={firstValue} />
      <SelectItem value="second" text="두 번째" />
    </Select>
    <output class="wrap-anywhere" data-testid="default-selected"
      >{JSON.stringify({ defaultSelected, defaultUpdates })}</output
    >
    <Select id="late-select" labelText="지연 선택" selected="late">
      {#if late}<SelectItem value="late" text="나중에 생긴 항목" />{/if}
    </Select>
    <Select id="empty-select" labelText="빈 값 선택" selected="">
      <SelectItem value="other" text="다른 값" />
      {#if empty}<SelectItem value="" text="실제 빈 값 항목" />{/if}
    </Select>
  </section>

  <section data-form-spacing="contained" aria-label="크기와 원본 변형">
    <h2 class="type-heading-02">크기·레이블·Fluid</h2>
    {#each ["xs", "sm", undefined, "xl"] as const as size, index (index)}
      <Select
        labelText={`크기 ${size ?? "기본"}`}
        id={`size-select-${size ?? "md"}`}
        {size}
      >
        <SelectItem value="one" text="첫 항목" />
        <SelectItem value="two" text="두 번째 항목" />
      </Select>
    {/each}
    <Select id="hidden-select" hideLabel labelText="숨긴 선택 레이블"
      ><SelectItem value="hidden" /></Select
    >
    <Select
      id="nolabel-select"
      noLabel
      labelText="표시하지 않는 레이블"
      aria-label="별도의 접근성 이름"><SelectItem value="none" /></Select
    >
    <Select id="custom-select">
      {#snippet labelChildren()}<strong>직접 만든 선택 레이블</strong>{/snippet}
      <SelectItemGroup><SelectItem value="custom" /></SelectItemGroup>
    </Select>
    <Select id="light-select" light labelText="밝은 면"
      ><SelectItem value="light" /></Select
    >
    <Select id="inline-select" inline labelText="정렬" helperText="기본 순서"
      ><SelectItem value="a" text="이름순" /><SelectItem
        value="b"
        text="최신순"
      /></Select
    >
    <Select id="long-select" labelText="긴 선택 항목"
      ><SelectItem
        value="long"
        text="선택한 내용이 길어서 한 줄에 담을 수 없는 경우 원본 네이티브 선택의 말줄임을 확인합니다."
      /></Select
    >
    <Select
      id="fluid-select"
      fluid
      labelText="Fluid 선택"
      helperText="Fluid에서 숨기는 도움말"
      ><SelectItem value="normal" text="기본 값" /></Select
    >
    <Select
      id="fluid-error-select"
      fluid
      labelText="Fluid 오류"
      invalid
      invalidText={longMessage}
      ><SelectItem value="invalid" text="오류 값" /></Select
    >
    <Select
      id="fluid-warning-select"
      fluid
      labelText="Fluid 경고"
      warn
      warnText="다시 확인해 주세요."
      ><SelectItem value="warning" text="경고 값" /></Select
    >
    <Select
      id="disabled-select"
      labelText="비활성 선택"
      disabled
      invalid
      warn
      invalidText="숨기는 오류"
      warnText="숨기는 경고"
      helperText="비활성 도움말"><SelectItem value="disabled" /></Select
    >
    <Select
      id="readonly-select"
      labelText="읽기 전용 선택"
      readonly
      invalid
      warn
      invalidText="숨기는 오류"
      warnText="숨기는 경고"
      helperText="읽기 전용 도움말"><SelectItem value="readonly" /></Select
    >
    <SelectFluidContext>
      <Select id="context-select" labelText="Fluid 문맥 상속"
        ><SelectItem value="fluid" /></Select
      >
      <Select id="context-inline-select" inline labelText="Inline 우선"
        ><SelectItem value="inline" /></Select
      >
    </SelectFluidContext>
  </section>

  <section class="flex flex-col gap-05" aria-label="Select Skeleton">
    <h2 class="type-heading-02">Skeleton</h2>
    <SelectSkeleton
      data-testid="select-skeleton"
      onclick={() => skeletonEvents++}
    />
    <SelectSkeleton hideLabel data-testid="select-skeleton-hidden" />
    <FluidSelectSkeleton
      data-testid="fluid-select-skeleton"
      onclick={() => skeletonEvents++}
    />
    <output data-testid="skeleton-events">{skeletonEvents}</output>
  </section>
</div>
