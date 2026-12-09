// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte 0.113.1의 달력 동작을 보존한 이식이다.
const ONE_MONTH = 1;
const PREFIX = "[carbon-components-svelte] DatePicker: ";
export function getUnsupportedOptionWarnings(flatpickrProps, context) {
  if (!flatpickrProps) return [];
  const rules = [
    [
      "wrap",
      !!flatpickrProps.wrap,
      "is not supported. Flatpickr is given the input element itself.",
    ],
    ["mode", true, "is ignored. Use datePickerType instead."],
    [
      "showMonths",
      context.datePickerType === "week" &&
        Number(flatpickrProps.showMonths) > ONE_MONTH,
      'is not supported with datePickerType="week".',
    ],
    [
      "positionElement",
      !context.portalled,
      "has no effect unless portalMenu is set.",
    ],
    ["appendTo", !context.portalled, "is overridden unless portalMenu is set."],
    ["altInput", !!context.displayFormat, "is ignored. displayFormat is set."],
    ["altFormat", !!context.displayFormat, "is ignored. displayFormat is set."],
    [
      "disable",
      context.disabledDates.length > 0,
      "is ignored. disabledDates is set.",
    ],
    [
      "enable",
      context.enabledDates.length > 0,
      "is ignored. enabledDates is set.",
    ],
  ];
  return rules
    .filter(
      ([option, applies]) => applies && flatpickrProps[option] !== undefined,
    )
    .map(
      ([option, , message]) => `${PREFIX}flatpickrProps.${option} ${message}`,
    );
}
