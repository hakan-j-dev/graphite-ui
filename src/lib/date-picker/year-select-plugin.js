// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte 0.113.1의 달력 동작을 보존한 이식이다.
const DECADE_YEARS = 10,
  GRID_YEARS = 12,
  GRID_LAST_OFFSET = 11,
  FIRST_MONTH = 0,
  FIRST_DAY = 1,
  ENTER_KEY = 13,
  NO_FOCUSED_YEAR = -1;
const defaultConfig = {
  dateFormat: "Y",
  altFormat: "Y",
  theme: "light",
};
function getEventTarget(event) {
  if (typeof event.composedPath === "function") {
    return event.composedPath()[0] ?? null;
  }
  return event.target;
}
export function yearSelectPlugin(pluginConfig) {
  const config = { ...defaultConfig, ...pluginConfig };
  return (fp) => {
    fp.config.dateFormat = config.dateFormat;
    fp.config.altFormat = config.altFormat;
    const self = { yearsContainer: null, rangeEl: null };
    function decadeStart(year = fp.currentYear) {
      return year - (year % DECADE_YEARS);
    }
    function clearUnnecessaryDOMElements() {
      if (!fp.rContainer || !fp.daysContainer || !fp.weekdayContainer) return;
      fp.rContainer.removeChild(fp.daysContainer);
      fp.rContainer.removeChild(fp.weekdayContainer);
      for (const element of fp.monthElements) {
        element.parentNode?.removeChild(element);
      }
      for (const element of fp.yearElements) {
        const wrapper = element.closest(".numInputWrapper") ?? element;
        wrapper.parentNode?.removeChild(wrapper);
      }
    }
    function updateRangeLabel() {
      if (!self.rangeEl) return;
      const start = decadeStart() - 1;
      self.rangeEl.textContent = `${start} - ${start + GRID_LAST_OFFSET}`;
    }
    function addRangeLabel() {
      const wrapper = fp.monthNav?.querySelector(".flatpickr-current-month");
      if (!wrapper) return;
      self.rangeEl = fp._createElement("span", "flatpickr-yearSelect-range");
      updateRangeLabel();
      wrapper.appendChild(self.rangeEl);
    }
    function addListeners() {
      fp._bind(fp.prevMonthNav, "click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        fp.changeYear(decadeStart() - DECADE_YEARS);
      });
      fp._bind(fp.nextMonthNav, "click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        fp.changeYear(decadeStart() + DECADE_YEARS);
      });
    }
    function buildYears() {
      if (!fp.rContainer) return;
      if (self.yearsContainer) {
        self.yearsContainer.replaceChildren();
      } else {
        self.yearsContainer = fp._createElement(
          "div",
          "flatpickr-yearSelect-years",
        );
        self.yearsContainer.tabIndex = -1;
        fp.calendarContainer.classList.add(
          `flatpickr-yearSelect-theme-${config.theme}`,
        );
        fp.rContainer.appendChild(self.yearsContainer);
      }
      const yearsContainer = self.yearsContainer;
      const start = decadeStart() - 1;
      for (let i = 0; i < GRID_YEARS; i++) {
        const year = start + i;
        const yearCell = fp._createElement("span", "flatpickr-yearSelect-year");
        yearCell.dateObj = new Date(year, FIRST_MONTH, FIRST_DAY);
        yearCell.$i = i;
        yearCell.textContent = String(year);
        yearCell.tabIndex = -1;
        yearCell.setAttribute("data-year", String(year));
        yearCell.addEventListener("click", selectYear);
        if (year === new Date().getFullYear()) {
          yearCell.classList.add("today");
          yearCell.setAttribute("aria-current", "date");
        }
        if (
          (fp.config.minDate &&
            yearCell.dateObj.getFullYear() < fp.config.minDate.getFullYear()) ||
          (fp.config.maxDate &&
            yearCell.dateObj.getFullYear() > fp.config.maxDate.getFullYear())
        ) {
          yearCell.classList.add("disabled");
          yearCell.setAttribute("aria-disabled", "true");
        }
        yearsContainer.appendChild(yearCell);
      }
      const firstYear = start;
      const lastYear = start + GRID_LAST_OFFSET;
      if (fp.config.minDate && firstYear <= fp.config.minDate.getFullYear()) {
        fp.prevMonthNav.classList.add("flatpickr-disabled");
      } else {
        fp.prevMonthNav.classList.remove("flatpickr-disabled");
      }
      if (fp.config.maxDate && lastYear >= fp.config.maxDate.getFullYear()) {
        fp.nextMonthNav.classList.add("flatpickr-disabled");
      } else {
        fp.nextMonthNav.classList.remove("flatpickr-disabled");
      }
      setCurrentlySelected();
    }
    function setCurrentlySelected() {
      if (!fp.rContainer || !fp.selectedDates.length) return;
      for (const selected of fp.rContainer.querySelectorAll(
        ".flatpickr-yearSelect-year.selected",
      )) {
        selected.classList.remove("selected");
      }
      const targetYear = fp.selectedDates[0].getFullYear();
      const year = fp.rContainer.querySelector(
        `.flatpickr-yearSelect-year[data-year="${targetYear}"]`,
      );
      year?.classList.add("selected");
    }
    function selectYear(event) {
      event.preventDefault();
      event.stopPropagation();
      const eventTarget = getEventTarget(event);
      if (
        eventTarget instanceof Element &&
        !eventTarget.classList.contains("disabled")
      ) {
        setYear(eventTarget.dateObj);
        fp.close();
      }
    }
    function setYear(date) {
      fp.setDate(new Date(date.getFullYear(), FIRST_MONTH, FIRST_DAY), true);
      setCurrentlySelected();
    }
    const shifts = {
      37: -1,
      39: 1,
      40: 3,
      38: -3,
    };
    function handleKeydown(_, __, ___, event) {
      const shouldMove = shifts[event.keyCode] !== undefined;
      if (!shouldMove && event.keyCode !== ENTER_KEY) return;
      if (!fp.rContainer || !self.yearsContainer) return;
      const currentlySelected = fp.rContainer.querySelector(
        ".flatpickr-yearSelect-year.selected",
      );
      let index = Array.prototype.indexOf.call(
        self.yearsContainer.children,
        document.activeElement,
      );
      if (index === NO_FOCUSED_YEAR) {
        const target =
          currentlySelected || self.yearsContainer.firstElementChild;
        target.focus();
        index = target.$i;
      }
      if (shouldMove) {
        self.yearsContainer.children[
          (GRID_YEARS + index + shifts[event.keyCode]) % GRID_YEARS
        ].focus();
      } else if (
        event.keyCode === ENTER_KEY &&
        self.yearsContainer.contains(document.activeElement)
      ) {
        setYear(document.activeElement.dateObj);
      }
    }
    function destroyPluginInstance() {
      if (!self.yearsContainer) return;
      for (const year of self.yearsContainer.querySelectorAll(
        ".flatpickr-yearSelect-year",
      )) {
        year.removeEventListener("click", selectYear);
      }
    }
    return {
      onParseConfig() {
        fp.config.mode = "single";
        fp.config.enableTime = false;
      },
      onValueUpdate: setCurrentlySelected,
      onKeyDown: handleKeydown,
      onYearChange: () => {
        buildYears();
        updateRangeLabel();
      },
      onReady: [
        () => {
          fp.currentMonth = 0;
        },
        clearUnnecessaryDOMElements,
        addRangeLabel,
        addListeners,
        buildYears,
        () => {
          fp.loadedPlugins.push("yearSelect");
        },
      ],
      onDestroy: destroyPluginInstance,
    };
  };
}
