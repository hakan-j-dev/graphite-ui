<script lang="ts">
  import DatePicker from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/DatePicker/DatePicker.svelte";
  import DatePickerInput from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/DatePicker/DatePickerInput.svelte";
  import DatePickerSkeleton from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/DatePicker/DatePickerSkeleton.svelte";
  import FluidDatePickerSkeleton from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/DatePicker/FluidDatePickerSkeleton.svelte";
  import TimePickerSkeleton from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/TimePicker/TimePickerSkeleton.svelte";
  import FluidTimePickerSkeleton from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/TimePicker/FluidTimePickerSkeleton.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
</script>

<!-- 고정 원본의 Skeleton 고유 치수와 placeholder 배치를 대조하는 참고 화면이다. -->
<div class="cf-form" data-form-spacing="standalone">
  <DatePickerSkeleton data-testid="source-date-skeleton" /><DatePickerSkeleton
    range
    data-testid="source-date-range-skeleton"
  />
  <FluidDatePickerSkeleton data-testid="source-fluid-date-skeleton" />
  <FluidDatePickerSkeleton
    range
    data-testid="source-fluid-date-range-skeleton"
  />
  <TimePickerSkeleton data-testid="source-time-skeleton" />
  <FluidTimePickerSkeleton data-testid="source-fluid-time-skeleton" />
  <FluidTimePickerSkeleton
    isOnlyTwo
    data-testid="source-fluid-time-two-skeleton"
  />
  <DatePicker fluid data-testid="source-date-fluid-error"
    ><DatePickerInput
      id="source-date-fluid-error-input"
      labelText="Fluid 오류 날짜"
      invalid
      invalidText="날짜 오류"
    /></DatePicker
  >
  <DatePicker fluid datePickerType="range" data-testid="source-date-fluid-range"
    ><DatePickerInput
      id="source-date-fluid-range-first"
      labelText="Fluid 시작"
    /><DatePickerInput
      id="source-date-fluid-range-last"
      labelText="Fluid 종료"
    /></DatePicker
  >
</div>
