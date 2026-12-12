// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte 0.113.1의 달력 동작을 보존한 이식이다.

import { motion, resolveDuration } from "@carbon/motion";
import { isCompositionKey } from "../internal/composition.js";
import { isMonthBeforeYear } from "./locale.js";
const DAYS_PER_WEEK = 7,
  DAY_MILLISECONDS = 86400000,
  MIDNIGHT_PART = 0,
  ISO_WEEK_MIDPOINT = 3,
  WEEK_LAST_DAY = 6,
  JANUARY = 0,
  ISO_WEEK_ANCHOR_DAY = 4;
const ENGLISH_LOCALE = {
  weekdays: {
    shorthand: ["S", "M", "T", "W", "Th", "F", "S"],
    longhand: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  },
};
export function resolveLocale(locale) {
  return locale === "en" ? ENGLISH_LOCALE : locale;
}
function updateClasses(instance, { isMonth = false, isYear = false } = {}) {
  const {
    calendarContainer,
    days,
    daysContainer,
    weekdayContainer,
    selectedDates,
  } = instance;
  calendarContainer.classList.add("bx--date-picker__calendar");
  calendarContainer.classList.toggle(
    "bx--date-picker__calendar--month",
    isMonth,
  );
  calendarContainer.classList.toggle("bx--date-picker__calendar--year", isYear);
  calendarContainer
    .querySelector(".flatpickr-month")
    ?.classList.add("bx--date-picker__month");
  weekdayContainer.classList.add("bx--date-picker__weekdays");
  for (const node of weekdayContainer.querySelectorAll(".flatpickr-weekday")) {
    node.classList.add("bx--date-picker__weekday");
  }
  if (daysContainer) {
    daysContainer.classList.add("bx--date-picker__days");
  }
  for (const node of days.querySelectorAll(".flatpickr-day")) {
    node.classList.add("bx--date-picker__day");
    if (node.classList.contains("today")) {
      node.classList.toggle("no-border", selectedDates.length > 0);
    }
  }
}
function markDisabledDayAriaState(_dObj, _dStr, _fp, dayElem) {
  if (dayElem.classList.contains("flatpickr-disabled")) {
    dayElem.setAttribute("aria-disabled", "true");
  }
}
function markTodayMonth(instance) {
  const now = new Date();
  const monthNodes =
    instance.rContainer?.querySelectorAll(".flatpickr-monthSelect-month") ?? [];
  for (const node of monthNodes) {
    const isToday =
      node.dateObj.getFullYear() === now.getFullYear() &&
      node.dateObj.getMonth() === now.getMonth();
    node.classList.toggle("today", isToday);
    if (isToday) {
      node.setAttribute("aria-current", "date");
    } else {
      node.removeAttribute("aria-current");
    }
  }
}
function snapToWeekStart(instance) {
  const [date] = instance.selectedDates;
  if (!date) return;
  const offset =
    (date.getDay() - instance.l10n.firstDayOfWeek + DAYS_PER_WEEK) %
    DAYS_PER_WEEK;
  if (offset === 0) return;
  instance.setDate(
    new Date(date.getFullYear(), date.getMonth(), date.getDate() - offset),
    false,
  );
}
function isoWeek(givenDate) {
  const date = new Date(givenDate.getTime());
  date.setHours(MIDNIGHT_PART, MIDNIGHT_PART, MIDNIGHT_PART, MIDNIGHT_PART);
  date.setDate(
    date.getDate() +
      ISO_WEEK_MIDPOINT -
      ((date.getDay() + WEEK_LAST_DAY) % DAYS_PER_WEEK),
  );
  const week1 = new Date(date.getFullYear(), JANUARY, ISO_WEEK_ANCHOR_DAY);
  return (
    1 +
    Math.round(
      ((date.getTime() - week1.getTime()) / DAY_MILLISECONDS -
        ISO_WEEK_MIDPOINT +
        ((week1.getDay() + WEEK_LAST_DAY) % DAYS_PER_WEEK)) /
        DAYS_PER_WEEK,
    )
  );
}
function isMonthFirst(locale) {
  return typeof locale !== "string" || isMonthBeforeYear(locale);
}

export function updateMonthNode(instance, locale) {
  const { longhand, shorthand } = instance.l10n.months;
  const monthText = (
    instance.config.shorthandCurrentMonth ? shorthand : longhand
  )[instance.currentMonth];
  let monthNode = instance.monthNav.querySelector(".cur-month");
  if (monthNode) {
    monthNode.textContent = monthText;
  } else {
    const monthSelectNode = instance.monthsDropdownContainer;
    const span = document.createElement("span");
    span.setAttribute("class", "cur-month");
    span.textContent = monthText;
    monthSelectNode.parentNode?.replaceChild(span, monthSelectNode);
    monthNode = span;
  }
  const yearWrapper = monthNode.parentNode?.querySelector(".numInputWrapper");
  if (!yearWrapper) return;
  if (isMonthFirst(locale)) {
    if (monthNode.nextSibling !== yearWrapper) {
      yearWrapper.parentNode?.insertBefore(monthNode, yearWrapper);
    }
  } else if (yearWrapper.nextSibling !== monthNode) {
    yearWrapper.insertAdjacentElement("afterend", monthNode);
  }
}
const MIRRORED_ATTRIBUTES = [
  "class",
  "disabled",
  "readonly",
  "placeholder",
  "pattern",
  "aria-describedby",
  "aria-invalid",
  "aria-errormessage",
  "data-invalid",
];
function mirrorInputState(source, target) {
  let mirroredClasses = new Set();
  function sync() {
    for (const name of MIRRORED_ATTRIBUTES) {
      if (name === "class") {
        for (const token of mirroredClasses) {
          if (!source.classList.contains(token)) target.classList.remove(token);
        }
        for (const token of source.classList) target.classList.add(token);
        mirroredClasses = new Set(source.classList);
        continue;
      }
      const value = source.getAttribute(name);
      if (value === null) target.removeAttribute(name);
      else target.setAttribute(name, value);
    }
  }
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(source, {
    attributes: true,
    attributeFilter: MIRRORED_ATTRIBUTES,
  });
  return observer;
}
const FORWARDED_EVENTS = ["focus", "blur", "keydown", "keyup", "paste"];
function forwardInputEvents(source, target) {
  for (const type of FORWARDED_EVENTS) {
    function forward(event) {
      const EventType = event.constructor;
      const replay = new EventType(event.type, event);
      target.dispatchEvent(replay);
      if (replay.defaultPrevented) event.preventDefault();
    }
    // 표시 형식용 입력에도 원래 입력과 같은 조합키 보호를 적용한다.
    if (type === "keydown") {
      source.addEventListener(
        type,
        (event) => {
          if (!isCompositionKey(event)) return;
          event.stopImmediatePropagation();
          forward(event);
        },
        { capture: true },
      );
    }
    source.addEventListener(type, forward);
  }
}
const hooksByInstance = new WeakMap();
function toHookArray(hook) {
  if (Array.isArray(hook)) return hook;
  return hook ? [hook] : [];
}
const errorHandlerBoxes = new WeakMap();
export function setErrorHandler(instance, handler) {
  const box = errorHandlerBoxes.get(instance);
  if (box) box.current = handler;
}
export async function createCalendar({
  options,
  base,
  input,
  dispatch,
  isDayBlocked,
}) {
  const { default: flatpickr } = await import("flatpickr");
  let RangePlugin;
  let monthSelectPlugin;
  let yearSelectPlugin;
  let weekSelectPlugin;
  if (options.mode === "range") {
    const importee = await import("flatpickr/dist/esm/plugins/rangePlugin");
    RangePlugin = importee.default;
  }
  if (options.mode === "month") {
    const importee = await import("flatpickr/dist/esm/plugins/monthSelect");
    monthSelectPlugin = importee.default;
  }
  if (options.mode === "year") {
    const importee = await import("./year-select-plugin.js");
    yearSelectPlugin = importee.yearSelectPlugin;
  }
  if (options.mode === "week") {
    const importee =
      await import("flatpickr/dist/esm/plugins/weekSelect/weekSelect");
    weekSelectPlugin = importee.default;
  }
  const plugins = [
    options.mode === "range" && RangePlugin
      ? new RangePlugin({ position: "left", input })
      : false,
    options.mode === "month" && monthSelectPlugin
      ? monthSelectPlugin({
          shorthand: true,
          dateFormat: options.dateFormat,
          altFormat: options.altFormat ?? options.dateFormat,
        })
      : false,
    options.mode === "year" && yearSelectPlugin
      ? yearSelectPlugin({
          dateFormat: options.dateFormat,
          altFormat: options.altFormat ?? options.dateFormat,
        })
      : false,
    options.mode === "week" && weekSelectPlugin ? weekSelectPlugin() : false,
  ].filter(Boolean);
  let altInputObserver;
  let createdInstance;
  function disconnectAltInputObserver(_s, _d, instance) {
    altInputObserver?.disconnect();
    altInputObserver = undefined;
    if (instance?.altInput?.id) {
      instance.input.id = instance.altInput.id;
      instance.altInput.removeAttribute("id");
    }
    if (options.inline && instance?.calendarContainer) {
      instance.input.parentNode?.appendChild(instance.calendarContainer);
    }
  }
  const errorHandlerBox = { current: options.errorHandler };
  function handleParseError(error) {
    const value =
      input && document.activeElement === input ? input.value : base.value;
    dispatch("error", { error, value });
    const userErrorHandler = errorHandlerBox.current;
    if (userErrorHandler) {
      userErrorHandler(error);
    } else {
      console.warn(error);
    }
  }
  function prepareOnReady(_s, _d, instance) {
    if (instance.altInput && instance.input.id) {
      instance.altInput.id = instance.input.id;
      instance.input.removeAttribute("id");
    }
    if (instance.altInput) {
      altInputObserver = mirrorInputState(instance.input, instance.altInput);
      forwardInputEvents(instance.altInput, instance.input);
    }
    if (!options.inline) return;
    applyCarbonMarkup(instance);
    instance.input
      .closest(".bx--date-picker-input__wrapper")
      ?.after(instance.calendarContainer);
  }
  function applyCarbonMarkup(instance) {
    updateClasses(instance, {
      isMonth: options.mode === "month",
      isYear: options.mode === "year",
    });
    if (options.mode !== "month" && options.mode !== "year") {
      updateMonthNode(instance, options.locale);
    }
    if (options.mode === "month") {
      markTodayMonth(instance);
    }
  }
  const carbonHooks = {
    onChange: [
      (_s, _d, instance) => {
        if (options.mode === "week") snapToWeekStart(instance);
        dispatch("change");
      },
    ],
    onClose: [
      () => {
        dispatch("close");
      },
    ],
    onMonthChange: [
      (_s, _d, instance) => {
        if (options.mode !== "month" && options.mode !== "year") {
          updateMonthNode(instance, options.locale);
        }
      },
    ],
    onYearChange: [
      (_s, _d, instance) => {
        if (options.mode === "month") {
          markTodayMonth(instance);
        }
      },
    ],
    onOpen: [
      (_s, _d, instance) => {
        dispatch("open");
        applyCarbonMarkup(instance);
        if (
          instance.config.animate &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          instance.calendarContainer.animate(
            [
              { opacity: 0, transform: "translateY(-20px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: parseFloat(resolveDuration("fast-02")),
              easing: motion("entrance", "productive"),
            },
          );
        }
      },
    ],
    onReady: [prepareOnReady],
    onDestroy: [disconnectAltInputObserver],
    onDayCreate: [
      (_dObj, _dStr, instance, dayElem) => {
        if (isDayBlocked?.(dayElem.dateObj, instance)) {
          dayElem.classList.add("flatpickr-disabled");
        }
      },
      markDisabledDayAriaState,
      (_dObj, _dStr, _fp, dayElem) => {
        dayElem.classList.add("bx--date-picker__day");
      },
    ],
  };
  const mergedHooks = {};
  for (const [name, hooks] of Object.entries(carbonHooks)) {
    mergedHooks[name] = [...hooks, ...toHookArray(options[name])];
  }
  const config = {
    allowInput: true,
    disableMobile: true,
    clickOpens: true,
    animate: false,
    ariaDateFormat: "l, F j, Y",
    plugins,
    nextArrow:
      '<svg width="16px" height="16px" viewBox="0 0 16 16"><polygon points="11,8 6,13 5.3,12.3 9.6,8 5.3,3.7 6,3 "/><rect width="16" height="16" style="fill: none" /></svg>',
    prevArrow:
      '<svg width="16px" height="16px" viewBox="0 0 16 16"><polygon points="5,8 10,3 10.7,3.7 6.4,8 10.7,12.3 10,13 "/><rect width="16" height="16" style="fill: none" /></svg>',
    ...options,
    mode:
      options.mode === "range" || options.mode === "multiple"
        ? options.mode
        : "single",
    locale: resolveLocale(options.locale),
    wrap: false,
    ...mergedHooks,
    errorHandler: handleParseError,
    ...(options.mode === "week" &&
      !options.getWeek && {
        getWeek: (date) => {
          const firstDayOfWeek = createdInstance?.l10n.firstDayOfWeek ?? 0;
          const offset =
            (date.getDay() - firstDayOfWeek + DAYS_PER_WEEK) % DAYS_PER_WEEK;
          return isoWeek(
            new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate() - offset + ISO_WEEK_MIDPOINT,
            ),
          );
        },
      }),
  };
  const instance = new flatpickr(base, config);
  createdInstance = instance;
  if (!Array.isArray(instance)) {
    instance.calendarContainer.style.setProperty(
      "--date-picker-duration",
      resolveDuration("fast-01"),
    );
    instance.calendarContainer.style.setProperty(
      "--date-picker-easing",
      motion("standard", "productive"),
    );
  }
  if (Array.isArray(instance)) return null;
  // 원본 객체와 constructor는 유지하며 Svelte의 깊은 Proxy가 원본의 가변 상태를 가리지 않게 한다.
  Object.setPrototypeOf(
    instance,
    Object.create(Object.getPrototypeOf(instance)),
  );
  hooksByInstance.set(instance, carbonHooks);
  errorHandlerBoxes.set(instance, errorHandlerBox);
  return instance;
}
export function resolveOptionValue(instance, name, value) {
  const carbonHooks = hooksByInstance.get(instance)?.[name];
  return carbonHooks ? [...carbonHooks, ...toHookArray(value)] : value;
}
