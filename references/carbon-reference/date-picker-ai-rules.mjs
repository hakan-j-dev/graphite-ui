// 고정 원본의 AI 위치와 여백을 기존 Carbon 역할에 연결한다.
export function validateDatePickerAIRules(datePicker, fluidDatePicker) {
  const require = (source, pattern, message) => {
    if (!pattern.test(source)) throw new Error(message);
  };
  require(datePicker, /inset-inline-end:\s*\$spacing-08;/, "날짜 AI 끝 위치가 달라졌습니다.");
  require(datePicker, /@include ai-gradient;\s*padding-inline-end:\s*\$spacing-10;/, "날짜 AI 입력 여백이 달라졌습니다.");
  require(datePicker, /> \*\s*\{\s*block-size:\s*1rem;/, "날짜 일반 장식 크기가 달라졌습니다.");
  require(fluidDatePicker, /\/\/ AI Label styles[^]*?inset-block-start:\s*convert\.to-rem\(43px\);/, "Fluid 날짜 AI 위치가 달라졌습니다.");
  require(fluidDatePicker, /padding-inline-end:\s*\$spacing-10;/, "Fluid 날짜 AI 입력 여백이 달라졌습니다.");
  return {
    end: "--cds-spacing-08",
    padding: "--cds-spacing-10",
    genericHeight: "--cds-spacing-05",
    fluidTop: "--cds-date-picker-fluid-icon-offset",
  };
}

// 기존 Svelte 입력의 아이콘·지우기 보완은 React AI 규격과 별도로 보존한다.
export function extractDatePickerSvelteIconPadding(css) {
  const value = (selector, property) => {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = css.match(
      new RegExp(`(?:^|})${escaped}\\{${property}:([0-9.]+)rem\\}`),
    );
    if (!match)
      throw new Error("고정 Svelte 날짜 아이콘 여백을 확인할 수 없습니다.");
    return Number(match[1]) * 16;
  };
  return {
    icon: value(".bx--date-picker__input--with-icon", "padding-right"),
    rangeIcon: value(
      ".bx--date-picker--range .bx--date-picker__input--with-icon",
      "padding-right",
    ),
    clear: value(".bx--date-picker__input--with-clear", "padding-right"),
    rangeClear: value(
      ".bx--date-picker--range .bx--date-picker__input--with-clear",
      "padding-right",
    ),
    clearWithIcon: value(
      ".bx--date-picker__input--with-clear.bx--date-picker__input--with-icon",
      "padding-right",
    ),
    clearIconEnd: value(".bx--date-picker__clear--with-icon", "right"),
  };
}
