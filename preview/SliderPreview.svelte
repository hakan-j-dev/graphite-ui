<script lang="ts">
  import Slider from "graphite-ui/Slider.svelte";
  import RangeSlider from "graphite-ui/RangeSlider.svelte";
  import SliderSkeleton from "graphite-ui/SliderSkeleton.svelte";
  import RangeSliderSkeleton from "graphite-ui/RangeSliderSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import type {
    SliderMarks,
    SliderRangeDetail,
    SliderRangeFocusDetail,
  } from "graphite-ui/slider.js";

  let value = $state(20);
  let lower = $state(20);
  let upper = $state(80);
  let minimum = $state(0);
  let maximum = $state(100);
  let gap = $state(10);
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let hideInput = $state(false);
  let fullWidth = $state(true);
  let singleRef = $state<HTMLDivElement | null>(null);
  let rangeRef = $state<HTMLDivElement | null>(null);
  let events = $state<string[]>([]);
  let wrapperClicks = $state(0);
  let formValue = $state("");
  let formRef = $state<HTMLFormElement | null>(null);
  let skeletonClicks = $state(0);
  let snapValue = $state(25);
  let verticalValue = $state(25);
  let verticalLower = $state(20);
  let verticalUpper = $state(70);
  let readonlyRangeLower = $state(20);
  let readonlyRangeUpper = $state(80);
  let markedValue = $state(0);
  let marks = $state<SliderMarks>([
    { value: 100, label: "끝" },
    { value: -1, label: "범위 밖" },
    { value: 0, label: "시작" },
    { value: 70, label: "높음" },
    { value: 25, label: "낮음" },
  ]);
  const log = (message: string) => (events = [...events, message]);
  const rangeLog = (type: string, event: CustomEvent<SliderRangeDetail>) =>
    log(`${type}:${event.detail.value},${event.detail.valueUpper}`);
  const focusLog = (type: string, event: CustomEvent<SliderRangeFocusDetail>) =>
    log(
      `${type}:${event.detail.handle}:${event.detail.value},${event.detail.valueUpper}`,
    );
</script>

<section
  aria-label="Slider 전체 계약"
  data-form-spacing="compact"
  class="inline-full min-inline-0"
>
  <h2 class="type-heading-02">Slider와 RangeSlider 전체 계약</h2>
  <p class="type-body-01">
    고정 원본의 최소 트랙 너비가 필요할 때 이 검증 영역 안에서 가로로
    스크롤합니다.
  </p>
  <div class="flex flex-wrap gap-03">
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        value = 60;
        lower = 30;
        upper = 90;
      }}>외부 값 변경</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        minimum = 35;
        maximum = 65;
      }}>범위 축소</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        minimum = 0;
        maximum = 100;
        gap = 10;
        value = 20;
        lower = 20;
        upper = 80;
      }}>기본값 복구</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (gap = 200)}
      >간격을 범위보다 크게</Button
    >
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
      onclick={() => {
        invalid = !invalid;
        warn = invalid;
      }}>오류 우선 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        invalid = false;
        warn = !warn;
      }}>경고 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (hideInput = !hideInput)}>숫자 입력 숨김</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (fullWidth = !fullWidth)}>전체 너비 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        events = [];
        wrapperClicks = 0;
      }}>이벤트 비우기</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() =>
        singleRef?.querySelector<HTMLElement>('[role="slider"]')?.focus()}
      >단일 ref 포커스</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() =>
        rangeRef?.querySelectorAll<HTMLElement>('[role="slider"]')[1]?.focus()}
      >범위 ref 포커스</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        if (formRef) formValue = JSON.stringify([...new FormData(formRef)]);
      }}>폼 값 확인</Button
    >
    <Button expressive={true} layout="inline" onclick={() => formRef?.reset()}
      >폼 초기화</Button
    >
  </div>
  <output data-testid="slider-state" class="wrap-anywhere"
    >{JSON.stringify({ value, lower, upper, minimum, maximum, gap })}</output
  >
  <pre
    data-testid="slider-events"
    class="type-code-01 whitespace-pre-wrap">{events.join("\n")}</pre>
  <output data-testid="slider-wrapper-events">{wrapperClicks}</output>
  <output data-testid="slider-form" class="wrap-anywhere">{formValue}</output>
  <div class="inline-full overflow-x-auto scrollbar-explicit">
    <form
      bind:this={formRef}
      data-form-spacing="compact"
      onsubmit={(event) => event.preventDefault()}
    >
      <Slider
        id="slider-basic"
        labelText="기본 단일 값"
        name="single"
        bind:value
        bind:ref={singleRef}
        min={minimum}
        max={maximum}
        {disabled}
        {readonly}
        readonlyText="읽기만 가능한 단일 값"
        {invalid}
        invalidText="허용하는 수량을 다시 확인해 주세요. 오류 설명이 길어져도 전체 문장을 읽을 수 있습니다."
        {warn}
        warnText="현재 수량을 확인해 주세요."
        helperText="마우스나 키보드로 단일 수량을 바꿀 수 있습니다."
        hideTextInput={hideInput}
        {fullWidth}
        data-testid="slider-basic"
        aria-label="단일 숫자 입력"
        oninput={(event) => log(`input:${event.detail}`)}
        onchange={(event) => log(`change:${event.detail}`)}
        onfocus={(event) => log(`focus:${event.type}`)}
        onblur={(event) => log(`blur:${event.type}`)}
        onclick={() => wrapperClicks++}
      />
      <RangeSlider
        id="range-basic"
        correctionText="허용 범위에서 가장 가까운 값으로 조정했습니다."
        labelText="기본 범위 값"
        ariaLabelInput="범위 최솟값"
        ariaLabelInputUpper="범위 최댓값"
        name="lower"
        nameUpper="upper"
        bind:value={lower}
        bind:valueUpper={upper}
        bind:ref={rangeRef}
        min={minimum}
        max={maximum}
        minGap={gap}
        {disabled}
        {readonly}
        readonlyText="읽기만 가능한 범위"
        {invalid}
        invalidText="두 값의 범위를 다시 확인해 주세요."
        {warn}
        warnText="두 값 사이 간격을 확인해 주세요."
        helperText="아래 값과 위 값 사이에 최소 간격을 유지합니다."
        hideTextInput={hideInput}
        {fullWidth}
        data-testid="range-basic"
        oninput={(event) => rangeLog("range-input", event)}
        onchange={(event) => rangeLog("range-change", event)}
        onfocus={(event) => focusLog("range-focus", event)}
        onblur={(event) => focusLog("range-blur", event)}
        onclick={() => wrapperClicks++}
      />
    </form>
  </div>
  <div
    class="inline-full overflow-x-auto scrollbar-explicit"
    data-form-spacing="compact"
  >
    <Slider
      labelText="눈금 스냅"
      bind:value={snapValue}
      {marks}
      snapToMarks
      stepMultiplier={2}
      inputType="text"
      selectTextOnFocus
      data-testid="slider-snap"
    />
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        marks = [
          { value: 0, label: "없음" },
          { value: 50, label: "절반" },
          { value: 100, label: "전체" },
        ];
      }}>눈금 동적 변경</Button
    >
    <output data-testid="slider-snap-state">{snapValue}</output>
    <Slider
      labelText="모든 단계 눈금"
      bind:value={markedValue}
      min={0}
      max={10}
      step={2}
      marks
      data-testid="slider-every-mark"
    />
    <Slider
      labelText="소수 단계"
      value={0.2}
      min={-1}
      max={1}
      step={0.1}
      stepMultiplier={2}
      data-testid="slider-decimal"
    />
    <Slider
      labelText="기준점이 다른 단계"
      value={3}
      min={3}
      max={13}
      step={2}
      data-testid="slider-step-origin"
    />
    <Slider
      labelText="표시 형식"
      value={40}
      minLabel="최소"
      formatValue={(value) => `${value}%`}
      light
      data-testid="slider-format"
    />
    <RangeSlider
      labelText="범위 표시 형식"
      value={20}
      valueUpper={70}
      ariaLabelInput="형식 하한"
      ariaLabelInputUpper="형식 상한"
      formatValue={(value) => `${value}개`}
      inputType="text"
      selectTextOnFocus
      light
      data-testid="range-format"
    />
    <RangeSlider
      labelText="범위의 시각 눈금"
      value={10}
      valueUpper={90}
      marks={[
        { value: 0, label: "0" },
        { value: 50, label: "50" },
        { value: 100, label: "100" },
      ]}
      ariaLabelInput="눈금 하한"
      ariaLabelInputUpper="눈금 상한"
      data-testid="range-marks"
    />
    <Slider
      labelText="숨긴 레이블"
      hideLabel
      value={30}
      data-testid="slider-hidden-label"
    />
    <Slider value={35} data-testid="slider-label-snippet">
      {#snippet labelChildren()}<strong>사용자 레이블 스니펫</strong>{/snippet}
    </Slider>
    <Slider
      labelText="동일한 양 끝"
      min={7}
      max={7}
      value={7}
      marks
      data-testid="slider-equal"
    />
    <RangeSlider
      labelText="동일한 범위 끝"
      min={7}
      max={7}
      value={7}
      valueUpper={7}
      ariaLabelInput="같은 하한"
      ariaLabelInputUpper="같은 상한"
      data-testid="range-equal"
    />
  </div>
  <div
    class="inline-full overflow-x-auto scrollbar-explicit"
    data-form-spacing="compact"
  >
    <Slider
      labelText="세로 단일 값"
      orientation="vertical"
      bind:value={verticalValue}
      marks={[
        { value: 0, label: "시작" },
        { value: 50, label: "중간" },
        { value: 100, label: "끝" },
      ]}
      data-testid="slider-vertical"
    />
    <RangeSlider
      labelText="세로 범위 값"
      orientation="vertical"
      bind:value={verticalLower}
      bind:valueUpper={verticalUpper}
      minGap={10}
      ariaLabelInput="세로 하한"
      ariaLabelInputUpper="세로 상한"
      data-testid="range-vertical"
    />
    <output data-testid="slider-vertical-state"
      >{JSON.stringify({
        value: verticalValue,
        lower: verticalLower,
        upper: verticalUpper,
      })}</output
    >
    <Slider
      labelText="읽기 전용 오류 숨김"
      readonly
      invalid
      warn
      invalidText="보이지 않는 오류"
      warnText="보이지 않는 경고"
      helperText="읽기 전용 설명"
      value={35}
      readonlyText="값은 읽기만 가능합니다"
      data-testid="slider-readonly"
    />
    <RangeSlider
      labelText="읽기 전용 범위"
      readonly
      invalid
      warn
      bind:value={readonlyRangeLower}
      bind:valueUpper={readonlyRangeUpper}
      ariaLabelInput="읽기 하한"
      ariaLabelInputUpper="읽기 상한"
      data-testid="range-readonly"
    />
    <Slider
      labelText="비활성 값"
      disabled
      invalid
      warn
      value={25}
      helperText="비활성 설명"
      data-testid="slider-disabled"
    />
    <RangeSlider
      labelText="비활성 범위"
      disabled
      invalid
      warn
      value={25}
      valueUpper={75}
      ariaLabelInput="비활성 하한"
      ariaLabelInputUpper="비활성 상한"
      data-testid="range-disabled"
    />
    <Slider
      labelText="입력이 없는 값"
      hideTextInput
      value={45}
      data-testid="slider-hidden"
    />
    <RangeSlider
      labelText="입력이 없는 범위"
      hideTextInput
      value={15}
      valueUpper={85}
      ariaLabelInput="숨김 하한"
      ariaLabelInputUpper="숨김 상한"
      data-testid="range-hidden"
    />
  </div>
  <div
    class="inline-full overflow-x-auto scrollbar-explicit"
    data-form-spacing="compact"
  >
    <SliderSkeleton
      data-testid="slider-skeleton"
      onclick={() => skeletonClicks++}
    />
    <SliderSkeleton hideLabel data-testid="slider-skeleton-hidden" />
    <RangeSliderSkeleton
      data-testid="range-skeleton"
      onclick={() => skeletonClicks++}
    />
    <RangeSliderSkeleton hideLabel data-testid="range-skeleton-hidden" />
    <output data-testid="slider-skeleton-events">{skeletonClicks}</output>
  </div>
</section>
