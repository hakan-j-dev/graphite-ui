// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 날짜·시간 입력과 flatpickr의 고유 치수를 고정 SCSS에서 추출한다.
export function extractDatePickerRules({
  datePicker,
  flatpickr,
  fluidDatePicker,
  timePicker,
  svelte,
}) {
  const get = (source, pattern, label) => {
    const value = source.match(pattern)?.[1];
    if (!value)
      throw new Error(`DatePicker 원본 ${label} 규격을 찾지 못했습니다.`);
    const rem = value.match(/^convert\.to-rem\(([\d.-]+)px\)$/);
    return rem ? `${Number(rem[1]) / 16}rem` : value;
  };
  const fluidOffset = get(
    fluidDatePicker,
    /--label\s*\{[^{}]*?inset-block-start:\s*([^;]+);/,
    "Fluid label",
  );
  const fluidInputPadding = get(
    fluidDatePicker,
    /padding:\s*convert\.to-rem\(32px\)\s*\$spacing-05\s*([^;]+);/,
    "Fluid input",
  );
  if (fluidOffset !== fluidInputPadding)
    throw new Error(
      "DatePicker의 Fluid label과 input 안쪽 치수가 달라졌습니다.",
    );
  const gridMargin = get(
    svelte ?? "",
    /\.flatpickr-monthSelect-months\{[^}]*?margin:([^;}]+)/,
    "month grid margin",
  );
  const yearMargin = get(
    svelte ?? "",
    /\.flatpickr-yearSelect-years\{[^}]*?margin:([^;}]+)/,
    "year grid margin",
  );
  const gridPadding = get(
    svelte ?? "",
    /\.flatpickr-monthSelect-month\{[^}]*?padding:([^;}]+)/,
    "month grid padding",
  );
  const yearPadding = get(
    svelte ?? "",
    /\.flatpickr-yearSelect-year\{[^}]*?padding:([^;}]+)/,
    "year grid padding",
  );
  if (gridMargin !== yearMargin || gridPadding !== yearPadding)
    throw new Error(
      "DatePicker 월·연도 격자의 고정 Svelte 규격이 달라졌습니다.",
    );
  const marginParts = gridMargin.split(/\s+/);
  if (marginParts.length !== 3)
    throw new Error("DatePicker 격자 margin 형식을 확인해 주세요.");
  const monthHeight = get(
    svelte ?? "",
    /\.flatpickr-calendar\.open\.bx--date-picker__calendar--month\{height:([^;}]+)/,
    "month calendar height",
  );
  const yearHeight = get(
    svelte ?? "",
    /\.flatpickr-calendar\.open\.bx--date-picker__calendar--year\{height:([^;}]+)/,
    "year calendar height",
  );
  if (monthHeight !== yearHeight)
    throw new Error("DatePicker 월·연도 달력의 높이가 달라졌습니다.");
  return {
    "--cds-date-picker-fluid-skeleton-value-offset": get(
      svelte ?? "",
      /\.bx--date-picker--fluid__skeleton \.bx--text-input\{[^}]*?top:([^;}]+)/,
      "Fluid skeleton value",
    ),
    "--cds-date-picker-select-calendar-height": monthHeight,
    "--cds-date-picker-range-gap": get(
      datePicker,
      /--date-picker-container:first-child\s*\{\s*margin-inline-end:\s*([^;]+);/,
      "range gap",
    ),
    "--cds-date-picker-select-grid-margin-block-start": marginParts[0],
    "--cds-date-picker-select-grid-margin-inline": marginParts[1],
    "--cds-date-picker-select-grid-margin-block-end": marginParts[2],
    "--cds-date-picker-select-grid-padding": gridPadding,
    "--cds-date-picker-simple-width": get(
      datePicker,
      /--date-picker--simple\s*\.#{\$prefix}--date-picker__input,[\s\S]*?\{\s*inline-size:\s*([^;]+);/,
      "simple width",
    ),
    "--cds-date-picker-simple-invalid-width": get(
      datePicker,
      /--date-picker-input__wrapper--warn\s*\{[\s\S]*?inline-size:\s*([^;]+);/,
      "simple invalid width",
    ),
    "--cds-date-picker-short-width": get(
      datePicker,
      /--date-picker--short\s*\{[\s\S]*?inline-size:\s*([^;]+);/,
      "short width",
    ),
    "--cds-date-picker-range-width": get(
      datePicker,
      /--date-picker--range[\s\S]*?inline-size:\s*(convert\.to-rem\(143\.5px\));/,
      "range width",
    ),
    "--cds-date-picker-calendar-width": get(
      flatpickr,
      /\.flatpickr-calendar\.open\s*\{[^{}]*?inline-size:\s*([^;]+);/,
      "calendar width",
    ),
    "--cds-date-picker-calendar-height": get(
      flatpickr,
      /\.flatpickr-calendar\.open\s*\{[^{}]*?block-size:\s*([^;]+);/,
      "calendar height",
    ),
    "--cds-date-picker-days-height": get(
      flatpickr,
      /\.dayContainer\s*\{[^{}]*?block-size:\s*([^;]+);/,
      "days height",
    ),
    "--cds-date-picker-month-height": get(
      flatpickr,
      /\.flatpickr-current-month\s*\{[^{}]*?block-size:\s*([^;]+);/,
      "month height",
    ),
    "--cds-date-picker-year-width": get(
      flatpickr,
      /\.numInputWrapper\s*\{[^{}]*?inline-size:\s*([^;]+);/,
      "year width",
    ),
    "--cds-date-picker-year-arrow-left": get(
      flatpickr,
      /\.numInputWrapper \.arrowUp,[^{}]*\{[^{}]*?inset-inline-start:\s*([^;]+);/,
      "year arrow left",
    ),
    "--cds-date-picker-year-arrow-down": get(
      flatpickr,
      /\.numInputWrapper \.arrowDown\s*\{\s*inset-block-start:\s*([^;]+);/,
      "year arrow down",
    ),
    "--cds-date-picker-today-offset": get(
      flatpickr,
      /\.flatpickr-day\.today[\s\S]*?inset-block-end:\s*([^;]+);/,
      "today dot",
    ),
    "--cds-date-picker-fluid-label-offset": fluidOffset,
    "--cds-date-picker-fluid-icon-offset": get(
      fluidDatePicker,
      /--date-picker--fluid \.#{\$prefix}--date-picker__icon\s*\{\s*inset-block-start:\s*([^;]+);/,
      "Fluid icon",
    ),
    "--cds-time-picker-input-width": get(
      timePicker,
      /--time-picker__input-field\s*\{[^{}]*?inline-size:\s*([^;]+);/,
      "time width",
    ),
    "--cds-time-picker-error-width": get(
      timePicker,
      /--time-picker__input-field-error\s*\{\s*inline-size:\s*([^;]+);/,
      "time error width",
    ),
  };
}
