<script lang="ts">
  import flatpickr from "flatpickr";
  let callbackInstance = $state.raw<Instance | null>(null),
    callbackKeys = $state<string[]>([]),
    callbackConstructor = $state<Instance["constructor"]>();
  function onReady(_dates: Date[], _value: string, instance: Instance) {
    callbackInstance = instance;
    callbackKeys = Reflect.ownKeys(instance).map(String).sort();
    callbackConstructor = instance.constructor;
  }
  import DatePicker from "graphite-ui/DatePicker.svelte";
  import DatePickerInput from "graphite-ui/DatePickerInput.svelte";
  import DatePickerSkeleton from "graphite-ui/DatePickerSkeleton.svelte";
  import FluidDatePickerSkeleton from "graphite-ui/FluidDatePickerSkeleton.svelte";
  import type { DatePickerType } from "graphite-ui/date-picker.js";
  import type { Instance } from "flatpickr/dist/types/instance";
  import { Korean } from "flatpickr/dist/l10n/ko";
  flatpickr.l10ns.ko = Korean;
  let mode = $state<DatePickerType>("single"),
    value = $state("2026-10-15"),
    from = $state(""),
    to = $state("");
  let selected = $state<readonly Date[]>([]),
    calendar = $state<Instance | null>(null),
    open = $state(false),
    inline = $state(false),
    disabled = $state(false),
    readonly = $state(false),
    fluid = $state(false),
    alternate = $state(false),
    korean = $state(
      new URLSearchParams(window.location.search).get("locale") === "ko",
    ),
    restricted = $state(false),
    iconOnly = $state(false),
    events = $state<string[]>([]),
    dialog = $state<HTMLDialogElement>();
  const format = $derived(
    mode === "year" ? "Y" : mode === "month" ? "Y-m" : "Y-m-d",
  );
  function event(type: string, detail: unknown) {
    events = [...events, `${type}:${JSON.stringify(detail)}`];
  }
</script>

<div class="flex min-inline-0 flex-col gap-07">
  <div data-form-spacing="standalone">
    <label
      >달력 종류<select aria-label="달력 종류" bind:value={mode}
        ><option value="simple">simple</option><option value="single"
          >single</option
        ><option value="range">range</option><option value="month">month</option
        ><option value="year">year</option><option value="week">week</option
        ><option value="multiple">multiple</option></select
      ></label
    >
    <div class="flex flex-wrap gap-05">
      {#each [{ key: "inline", label: "항상 표시" }, { key: "disabled", label: "비활성" }, { key: "readonly", label: "읽기 전용" }, { key: "fluid", label: "Fluid" }, { key: "alternate", label: "표시 형식" }, { key: "korean", label: "한국어" }, { key: "restricted", label: "날짜 제한" }, { key: "iconOnly", label: "아이콘 경로" }] as option (option.key)}<label
          ><input
            type="checkbox"
            checked={{
              inline,
              disabled,
              readonly,
              fluid,
              alternate,
              korean,
              restricted,
              iconOnly,
            }[option.key]}
            onchange={(e) => {
              const checked = e.currentTarget.checked;
              if (option.key === "inline") inline = checked;
              if (option.key === "disabled") disabled = checked;
              if (option.key === "readonly") readonly = checked;
              if (option.key === "fluid") fluid = checked;
              if (option.key === "alternate") alternate = checked;
              if (option.key === "korean") korean = checked;
              if (option.key === "restricted") restricted = checked;
              if (option.key === "iconOnly") iconOnly = checked;
            }}
          />{option.label}</label
        >{/each}
    </div>
  </div>
  <form data-testid="date-picker-form" data-form-spacing="standalone">
    <DatePicker
      data-testid="date-picker-main"
      datePickerType={mode}
      bind:value
      bind:valueFrom={from}
      bind:valueTo={to}
      bind:selectedDates={selected}
      bind:calendar
      bind:open
      dateFormat={format}
      displayFormat={alternate ? "F j, Y" : undefined}
      locale={korean ? "ko" : "en"}
      {inline}
      {fluid}
      clearable
      flatpickrProps={{ static: true, onReady, clickOpens: !iconOnly }}
      initialMonth="2026-10-01"
      minDate={restricted ? "2026-10-10" : null}
      maxDate={restricted ? "2026-10-25" : null}
      disabledDates={restricted ? ["2026-10-20"] : []}
      minRangeDays={restricted ? 3 : undefined}
      maxRangeDays={restricted ? 7 : undefined}
      onchange={(e) => event("change", e.detail)}
      onopen={(e) => event("open", e.detail)}
      onclose={(e) => event("close", e.detail)}
      onclear={() => event("clear", null)}
      onerror={(e) => event("error", e.detail)}
    >
      <DatePickerInput
        id="date-picker-from"
        name="date"
        labelText={mode === "range" ? "시작 날짜" : "날짜"}
        helperText={format}
        iconDescription="날짜 달력"
        {disabled}
        {readonly}
        selectTextOnFocus
      />{#if mode === "range"}<DatePickerInput
          id="date-picker-to"
          name="dateTo"
          labelText="종료 날짜"
          {disabled}
          {readonly}
        />{/if}
    </DatePicker>
    <button type="reset">폼 초기화</button>
  </form>
  <div class="flex flex-wrap gap-05">
    <button type="button" onclick={() => (open = !open)}>달력 열기 전환</button
    ><button
      type="button"
      onclick={() => {
        selected = [new Date(2026, 9, 18)];
      }}>Date 바인딩</button
    ><button
      type="button"
      onclick={() => {
        value = "2026-10-22";
        from = "2026-10-12";
        to = "2026-10-16";
      }}>문자열 바인딩</button
    ><button type="button" onclick={() => dialog?.showModal()}
      >포털 대화상자</button
    >
  </div>
  <output class="type-code-01 wrap-anywhere" data-testid="date-picker-state"
    >{JSON.stringify({
      value,
      from,
      to,
      selected: selected.map((date) => date.toISOString()),
      open,
      ready: !!calendar,
      mode,
      month: calendar?.currentMonth,
      year: calendar?.currentYear,
      sameInstance: calendar === callbackInstance,
      sameKeys:
        !!calendar &&
        JSON.stringify(Reflect.ownKeys(calendar).map(String).sort()) ===
          JSON.stringify(callbackKeys),
      sameConstructor: calendar?.constructor === callbackConstructor,
    })}</output
  ><output class="type-code-01 wrap-anywhere" data-testid="date-picker-events"
    >{JSON.stringify(events)}</output
  >
  <section data-form-spacing="standalone" aria-label="Fluid 날짜 상태">
    <DatePicker fluid data-testid="date-fluid-error"
      ><DatePickerInput
        id="date-fluid-error-input"
        labelText="Fluid 오류 날짜"
        invalid
        invalidText="날짜 오류"
      /></DatePicker
    >
    <DatePicker fluid datePickerType="range" data-testid="date-fluid-range"
      ><DatePickerInput
        id="date-fluid-range-first"
        labelText="Fluid 시작"
      /><DatePickerInput
        id="date-fluid-range-last"
        labelText="Fluid 종료"
      /></DatePicker
    >
  </section>
  <section data-form-spacing="standalone" aria-label="입력 상태">
    <DatePicker datePickerType="single"
      ><DatePickerInput
        id="date-error"
        labelText="날짜 오류"
        invalid
        invalidText="날짜를 확인하세요."
        warn
        warnText="주의"
        helperText="숨기는 도움말"
      /></DatePicker
    ><DatePicker datePickerType="simple"
      ><DatePickerInput
        id="date-warning"
        labelText="날짜 주의"
        warn
        warnText="예정 날짜입니다."
      /></DatePicker
    ><DatePicker datePickerType="simple" short
      ><DatePickerInput
        id="date-short"
        labelText="짧은 날짜"
        size="sm"
      /></DatePicker
    >
  </section>
  <section class="flex flex-col gap-07" aria-label="날짜 로딩">
    <DatePickerSkeleton /><DatePickerSkeleton range /><FluidDatePickerSkeleton
    /><FluidDatePickerSkeleton range />
  </section>
  <dialog
    bind:this={dialog}
    class="max-inline-full bg-layer p-05 text-text-primary"
  >
    <form method="dialog"><button>대화상자 닫기</button></form>
    <DatePicker
      datePickerType="single"
      portalMenu
      dateFormat="Y-m-d"
      value="2026-10-15"
      data-testid="date-picker-portal"
      ><DatePickerInput id="date-portal" labelText="포털 날짜" /></DatePicker
    >
  </dialog>
</div>
