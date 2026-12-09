const NOT_FOUND = -1;
const FORMATTER_CACHE_LIMIT = 32;

// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte의 숫자 정규화·반올림과 Intl 캐시 동작을 옮긴다.
const digitRanges = [
  [0x0660, 0x0669],
  [0x06f0, 0x06f9],
  [0x0966, 0x096f],
  [0x09e6, 0x09ef],
  [0xff10, 0xff19],
];
const formatters = new Map<string, Intl.NumberFormat>();

function normalizeDigits(raw: string) {
  let normalized = "";
  for (const character of raw) {
    const code = character.codePointAt(0)!;
    const range = digitRanges.find(
      ([start, end]) => code >= start && code <= end,
    );
    normalized += range ? String(code - range[0]) : character;
  }
  return normalized;
}

export function parseNumber(raw: string, normalizeLocale = false) {
  if (raw === "" || raw === "-") return null;
  let normalized = normalizeDigits(raw);
  const lastComma = Math.max(
    normalized.lastIndexOf(","),
    normalized.lastIndexOf("٫"),
  );
  const lastDot = normalized.lastIndexOf(".");
  if (normalizeLocale && lastComma !== NOT_FOUND && lastDot !== NOT_FOUND) {
    normalized =
      lastComma > lastDot
        ? normalized.replace(/\./g, "").replace(/[,٫]/g, ".")
        : normalized.replace(/[,٫]/g, "");
  } else normalized = normalized.replace(/[,٫]/g, ".");
  const value = Number(normalized);
  return Number.isNaN(value) ? null : value;
}

export function parseLocaleNumber(raw: string, group: string, decimal: string) {
  if (raw === "" || raw === "-") return null;
  const ungrouped = group ? raw.split(group).join("") : raw;
  const value = Number(normalizeDigits(ungrouped.replace(decimal, ".")));
  return Number.isNaN(value) ? null : value;
}

export function getNumberFormatter(
  locale: string,
  options?: Intl.NumberFormatOptions,
) {
  const key = JSON.stringify([locale, options]);
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    if (formatters.size === FORMATTER_CACHE_LIMIT)
      formatters.delete(formatters.keys().next().value!);
    formatters.set(key, formatter);
  }
  return formatter;
}

export function defaultNumber(stepStartValue?: number, min?: number) {
  return stepStartValue ?? min ?? 0;
}

export function stepNumber(
  value: number,
  step: number,
  min?: number,
  max?: number,
) {
  const bounded =
    max !== undefined && value > max
      ? max
      : min !== undefined && value < min
        ? min
        : value;
  const decimals = step.toString().split(".")[1]?.length ?? 0;
  return Number(bounded.toFixed(decimals));
}

export function reflectNumberDefault(
  node: HTMLInputElement,
  value: string | number | null | undefined,
) {
  const apply = (next: typeof value) => {
    if (next !== undefined)
      node.defaultValue = next === null ? "" : String(next);
  };
  apply(value);
  return { update: apply };
}

export function followNumberFormReset(
  node: HTMLInputElement,
  callback: () => void,
) {
  let onReset = callback;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const reset = (event: Event) => {
    if (!node.form || event.target !== node.form) return;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      if (!event.defaultPrevented) onReset();
    });
  };
  window.addEventListener("reset", reset, true);
  return {
    update(next: () => void) {
      onReset = next;
    },
    destroy() {
      window.removeEventListener("reset", reset, true);
      clearTimeout(timeout);
    },
  };
}
