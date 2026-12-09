<script lang="ts">
  import TimePickerSelectContextProbe from "./TimePickerSelectContextProbe.svelte";
  import type { CarbonSelectContext } from "graphite-ui/select-context.js";
  let zoneContext = $state.raw<CarbonSelectContext>();
  import { provideInputSize } from "graphite-ui/input-size-context.js";
  provideInputSize("lg");
  import TimePicker from "graphite-ui/TimePicker.svelte";
  import TimePickerSelect from "graphite-ui/TimePickerSelect.svelte";
  import SelectItem from "graphite-ui/SelectItem.svelte";
  import TimePickerSkeleton from "graphite-ui/TimePickerSkeleton.svelte";
  import FluidTimePickerSkeleton from "graphite-ui/FluidTimePickerSkeleton.svelte";
  let value = $state<string | number>("10:30");
  let period = $state<string | number>("PM");
  let zone = $state<string | number>(9);
  let disabled = $state(false);
  let readonly = $state(false);
  let fluid = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let size = $state<"sm" | "xl" | undefined>();
  let events = $state<string[]>([]);
</script>

<div class="flex min-inline-0 flex-col gap-07">
  <div data-form-spacing="standalone">
    <div class="flex flex-wrap gap-05">
      <label><input type="checkbox" bind:checked={disabled} />비활성</label
      ><label><input type="checkbox" bind:checked={readonly} />읽기 전용</label
      ><label><input type="checkbox" bind:checked={fluid} />Fluid</label><label
        ><input type="checkbox" bind:checked={invalid} />오류</label
      ><label><input type="checkbox" bind:checked={warn} />주의</label>
    </div>
    <label
      >크기<select
        aria-label="시간 크기"
        onchange={(e) =>
          (size =
            e.currentTarget.value === "default"
              ? undefined
              : (e.currentTarget.value as "sm" | "xl"))}
        ><option value="default">기본</option><option value="sm">작게</option
        ><option value="xl">크게</option></select
      ></label
    >
  </div>
  <form data-testid="time-picker-form" data-form-spacing="standalone">
    <TimePicker
      data-testid="time-picker-main"
      id="time-field"
      name="time"
      labelText="수령 시간"
      helperText="12시간 형식"
      bind:value
      {disabled}
      {readonly}
      {fluid}
      {invalid}
      {warn}
      {size}
      invalidText="시간을 확인하세요."
      warnText="예정 시간입니다."
      selectTextOnFocus
      oninput={(e) => (events = [...events, `input:${e.type}`])}
      onchange={(e) => (events = [...events, `change:${e.type}`])}
    >
      <TimePickerSelect
        id="time-period"
        name="period"
        labelText="오전 오후"
        bind:value={period}
        ><SelectItem value="AM" /><SelectItem value="PM" /></TimePickerSelect
      ><TimePickerSelect
        id="time-zone"
        name="zone"
        labelText="시간대"
        bind:value={zone}
        ><TimePickerSelectContextProbe
          oncontext={(context) => (zoneContext = context)}
        /><SelectItem value={0} text="UTC" /><SelectItem
          value={9}
          text="KST"
        /></TimePickerSelect
      >
    </TimePicker><button type="reset">폼 초기화</button>
  </form>
  <button type="button" onclick={() => zoneContext?.selectedValue.set(9)}
    >문맥 선택값</button
  >
  <output class="type-code-01 wrap-anywhere" data-testid="time-picker-state"
    >{JSON.stringify({ value, period, zone, events })}</output
  >
  <section aria-label="시간 로딩" class="flex flex-col gap-07">
    <TimePickerSkeleton /><FluidTimePickerSkeleton /><FluidTimePickerSkeleton
      isOnlyTwo
    />
  </section>
</div>
