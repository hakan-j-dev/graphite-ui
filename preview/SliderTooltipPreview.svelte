<script lang="ts">
  import Slider from "graphite-ui/Slider.svelte";
  import RangeSlider from "graphite-ui/RangeSlider.svelte";
  import type { SliderOrientation } from "graphite-ui/slider.js";
  let single = $state(20),
    lower = $state(20),
    upper = $state(80);
  let hideInput = $state(true),
    formatted = $state(false),
    disabled = $state(false),
    readonly = $state(false),
    invalid = $state(false),
    mounted = $state(true);
  let orientation = $state<SliderOrientation>("horizontal");
  let events = $state<string[]>([]),
    submitted = $state<Record<string, FormDataEntryValue>>({});
  const action =
    "border border-border-strong bg-layer px-04 py-03 text-text-primary focus:outline-2 focus:outline-focus";
</script>

<section
  data-form-spacing="compact"
  class="inline-full min-inline-0"
  aria-label="Slider 값 설명 검증"
>
  <h2 class="type-heading-02">숨긴 숫자 입력의 값 Tooltip</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      ><input type="checkbox" bind:checked={hideInput} />숫자 입력 숨김</label
    >
    <label><input type="checkbox" bind:checked={formatted} />값 표시 변환</label
    >
    <label
      ><input type="checkbox" bind:checked={disabled} />슬라이더 비활성</label
    >
    <label
      ><input type="checkbox" bind:checked={readonly} />슬라이더 읽기 전용</label
    >
    <label><input type="checkbox" bind:checked={invalid} />슬라이더 오류</label>
    <label><input type="checkbox" bind:checked={mounted} />슬라이더 표시</label>
    <label
      >방향<select aria-label="값 설명 방향" bind:value={orientation}
        ><option value="horizontal">horizontal</option><option value="vertical"
          >vertical</option
        ></select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-03">
    <button
      type="button"
      class={action}
      onclick={() => {
        single = 20;
        lower = 20;
        upper = 80;
      }}>값 복원</button
    >
    <button
      type="button"
      class={action}
      onclick={() => {
        single = 35;
        lower = 25;
        upper = 75;
      }}>외부 값 변경</button
    >
  </div>
  <button type="button" class={action} data-testid="slider-tooltip-before"
    >슬라이더 앞</button
  >
  <form
    data-form-spacing="compact"
    class="inline-full min-inline-0"
    onsubmit={(event) => {
      event.preventDefault();
      submitted = Object.fromEntries(new FormData(event.currentTarget));
    }}
  >
    {#if mounted}
      <div
        class="inline-full overflow-x-auto"
        data-testid="slider-tooltip-scroll"
      >
        <Slider
          data-testid="slider-tooltip-single"
          id="tooltip-single"
          name="single"
          labelText="단일 선택"
          bind:value={single}
          hideTextInput={hideInput}
          formatValue={formatted ? (value) => `${value}%` : undefined}
          {orientation}
          {disabled}
          {readonly}
          {invalid}
          invalidText="단일 값 오류"
          helperText="단일 값 도움말"
          fullWidth
          oninput={(event) =>
            (events = [...events, `single-input:${event.detail}`])}
          onchange={(event) =>
            (events = [...events, `single-change:${event.detail}`])}
        />
      </div>
      <div
        class="inline-full overflow-x-auto"
        data-testid="range-tooltip-scroll"
      >
        <RangeSlider
          data-testid="slider-tooltip-range"
          id="tooltip-range"
          name="lower"
          nameUpper="upper"
          labelText="범위 선택"
          ariaLabelInput="하한 선택"
          ariaLabelInputUpper="상한 선택"
          bind:value={lower}
          bind:valueUpper={upper}
          hideTextInput={hideInput}
          formatValue={formatted ? (value) => `${value}%` : undefined}
          {orientation}
          {disabled}
          {readonly}
          {invalid}
          invalidText="범위 값 오류"
          helperText="범위 값 도움말"
          fullWidth
          oninput={(event) =>
            (events = [
              ...events,
              `range-input:${event.detail.value},${event.detail.valueUpper}`,
            ])}
          onchange={(event) =>
            (events = [
              ...events,
              `range-change:${event.detail.value},${event.detail.valueUpper}`,
            ])}
        />
      </div>
    {/if}
    <button class={action} type="submit" data-testid="slider-tooltip-submit"
      >폼 확인</button
    >
  </form>
  <button type="button" class={action} data-testid="slider-tooltip-after"
    >슬라이더 뒤</button
  >
  <output
    class="block inline-full min-inline-0 wrap-anywhere"
    data-testid="slider-tooltip-state"
    >{JSON.stringify({
      single,
      lower,
      upper,
      hideInput,
      formatted,
      disabled,
      readonly,
      invalid,
      orientation,
      events,
      submitted,
    })}</output
  >
</section>
