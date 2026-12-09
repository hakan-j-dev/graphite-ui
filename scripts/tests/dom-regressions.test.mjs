import assert from "node:assert/strict";
import test from "node:test";
import {
  floatingPosition,
  getFixedPositionOrigin,
} from "../../src/lib/portal/floating-position.ts";
import { isEventTargetInsidePortaledCalendar } from "../../src/lib/date-picker/date-picker-top-layer.js";
import { progressKeydown } from "../../src/lib/progress-indicator/progress-indicator-context.ts";
import { listenForMenuDismissal } from "../../src/lib/menu/menu.ts";
import {
  getTableEventRow,
  getTableEventTarget,
  observeExpandedRow,
} from "../../src/lib/data-table/table-interaction.ts";
import {
  batchTabsUpdates,
  registerTabItem,
  removeTabItem,
  resolveTabSelection,
  syncTabsOrder,
} from "../../src/lib/tabs/tabs.ts";
import { get, writable } from "svelte/store";

function stubGlobal(t, name, value) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, value });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, name, previous);
    else delete globalThis[name];
  });
}

class TestNode {
  constructor(tagName, parentElement = null) {
    this.tagName = tagName;
    this.parentElement = parentElement;
  }

  contains(target) {
    for (let node = target; node; node = node.parentElement) {
      if (node === this) return true;
    }
    return false;
  }

  closest(selector) {
    const tags = selector.split(",");
    for (let node = this; node; node = node.parentElement) {
      if (tags.includes(node.tagName)) return node;
    }
    return null;
  }
}

test("Menu는 Tab의 순차 이동을 허용하고 Escape에서만 포커스를 돌린다", async (t) => {
  const document = new EventTarget();
  const dismiss = t.mock.fn();
  const cleanup = listenForMenuDismissal(document, dismiss);
  const press = (key, shiftKey = false) =>
    document.dispatchEvent(
      Object.assign(new Event("keydown", { cancelable: true }), {
        key,
        shiftKey,
      }),
    );
  const nextTask = () => new Promise((resolve) => setTimeout(resolve));

  for (const shift of [false, true]) {
    assert.equal(press("Tab", shift), true);
    assert.equal(dismiss.mock.callCount(), 0);
    await nextTask();
    assert.equal(dismiss.mock.callCount(), 1);
    assert.deepEqual(dismiss.mock.calls[0].arguments, [false]);
    dismiss.mock.resetCalls();
  }
  assert.equal(press("Escape"), false);
  assert.deepEqual(dismiss.mock.calls[0].arguments, [true]);
  press("Tab");
  cleanup();
  assert.equal(press("Escape"), true);
  await nextTask();
  assert.equal(dismiss.mock.callCount(), 1);
});

test("표의 위임 클릭은 이벤트 대상에서 가장 가까운 표에만 전달된다", (t) => {
  stubGlobal(t, "Element", TestNode);
  const table = new TestNode("table");
  const row = new TestNode("tr[data-row-index]", table);
  const cell = new TestNode("td", row);
  const nested = new TestNode("table", cell);
  const nestedRow = new TestNode("tr[data-row-index]", nested);
  const nestedButton = new TestNode("button", new TestNode("td", nestedRow));
  assert.equal(getTableEventTarget({ target: cell }, table), cell);
  assert.equal(getTableEventTarget({ target: nestedButton }, table), null);
  assert.equal(
    getTableEventTarget({ target: nestedButton }, nested),
    nestedButton,
  );
  assert.equal(getTableEventRow(cell, table), row);
  assert.equal(getTableEventRow(nestedButton, nested), nestedRow);
  assert.equal(getTableEventRow(nested, nested), null);
});

test("상세 행을 접으면 내부 포커스를 먼저 펼침 버튼에 돌리고 inert를 적용한다", (t) => {
  let notify;
  const disconnect = t.mock.fn();
  stubGlobal(
    t,
    "MutationObserver",
    class {
      constructor(callback) {
        notify = callback;
      }
      observe() {}
      disconnect() {
        disconnect();
      }
    },
  );
  const group = new TestNode("tbody");
  let expanded = false;
  const document = { activeElement: null };
  const focus = t.mock.fn(() => {
    assert.equal(detail.inert, false);
    document.activeElement = button;
  });
  const button = { focus };
  const parent = {
    matches: () => !expanded,
    querySelector: () => button,
  };
  const detail = Object.assign(new TestNode("tr", group), {
    previousElementSibling: parent,
    ownerDocument: document,
    inert: false,
  });
  const link = new TestNode("a", detail);

  const action = observeExpandedRow(detail, false);
  assert.equal(detail.inert, true);
  expanded = true;
  notify();
  assert.equal(detail.inert, false);
  document.activeElement = link;
  expanded = false;
  notify();
  notify();
  assert.equal(document.activeElement, button);
  assert.equal(focus.mock.callCount(), 1);
  assert.equal(detail.inert, true);
  expanded = true;
  action.update(true);
  assert.equal(detail.inert, true);
  const previousDisconnects = disconnect.mock.callCount();
  action.destroy();
  assert.equal(disconnect.mock.callCount(), previousDisconnects + 1);
});

test("탭 선택은 ID 또는 인덱스가 비활성이면 첫 활성 항목으로 복구한다", () => {
  const items = ["first", "second", "third"].map((id, index) => ({
    id,
    index,
    disabled: index === 0,
  }));
  assert.deepEqual(resolveTabSelection(items, undefined, 0), {
    id: "second",
    index: 1,
  });
  assert.deepEqual(resolveTabSelection(items, "first", 2), {
    id: "second",
    index: 1,
  });
  assert.deepEqual(resolveTabSelection(items, "third", 0), {
    id: "third",
    index: 2,
  });
  assert.deepEqual(resolveTabSelection(items, "removed", 2), {
    id: "third",
    index: 2,
  });
  assert.equal(resolveTabSelection(items.slice(0, 1), "first", 0), undefined);
  assert.equal(resolveTabSelection([], "first", 0), undefined);
});

test("탭과 패널의 배치 등록은 이전 ID를 제거하고 DOM 순서와 인덱스를 맞춘다", async () => {
  const items = writable([]);
  let domIds = ["old", "remove", "keep"];
  const root = {
    querySelectorAll: () => domIds.map((id) => ({ id })),
  };
  const batch = batchTabsUpdates(items, (entries) =>
    syncTabsOrder(root, "[role=tabpanel]", entries),
  );
  const [changed, removed, kept] = domIds.map((id) => {
    const registration = Symbol();
    batch((entries) => registerTabItem(entries, { id }, registration));
    return registration;
  });
  await Promise.resolve();

  domIds = ["keep", "nested", "new"];
  // DOM이 먼저 바뀌어도 등록이 반영되기 전에 기존 ID를 잃지 않는다.
  assert.deepEqual(
    syncTabsOrder(root, "[role=tabpanel]", get(items)),
    get(items),
  );
  batch((entries) => registerTabItem(entries, { id: "new" }, changed));
  batch((entries) => removeTabItem(entries, "remove", removed));
  await Promise.resolve();
  assert.deepEqual(get(items), [
    { id: "keep", index: 0 },
    { id: "new", index: 1 },
  ]);

  domIds = ["new", "keep"];
  batch((entries) => registerTabItem(entries, { id: "new" }, kept));
  batch((entries) => registerTabItem(entries, { id: "keep" }, changed));
  await Promise.resolve();
  assert.deepEqual(get(items), [
    { id: "new", index: 0 },
    { id: "keep", index: 1 },
  ]);

  domIds = ["keep"];
  batch((entries) => removeTabItem(entries, "keep", kept));
  await Promise.resolve();
  assert.deepEqual(get(items), [{ id: "keep", index: 0 }]);
});

test("floatingPosition은 상하 배치의 시작과 끝만 RTL에서 반전한다", () => {
  const options = {
    anchorRect: {
      top: 100,
      bottom: 132,
      left: 120,
      right: 200,
      width: 80,
      height: 32,
    },
    floatingRect: {
      top: 0,
      bottom: 24,
      left: 0,
      right: 50,
      width: 50,
      height: 24,
    },
    viewport: { innerWidth: 800, innerHeight: 600, scrollX: 17, scrollY: 29 },
    intrinsicWidth: true,
    gapTop: 4,
    gapBottom: 6,
    horizontalGapLeft: 8,
    horizontalGapRight: 10,
  };

  for (const [direction, intrinsicAlign, top, leftLtr, leftRtl] of [
    ["top", "start", 101, 137, 217],
    ["top", "end", 101, 217, 137],
    ["bottom", "start", 167, 137, 217],
    ["bottom", "end", 167, 217, 137],
    ["left", "start", 129, 79, 79],
    ["left", "end", 137, 79, 79],
    ["right", "start", 129, 227, 227],
    ["right", "end", 137, 227, 227],
  ]) {
    for (const dir of ["ltr", "rtl"]) {
      const {
        actualDirection,
        left,
        top: actualTop,
      } = floatingPosition({
        ...options,
        direction,
        intrinsicAlign,
        rtl: dir === "rtl",
      });
      assert.deepEqual(
        { direction: actualDirection, left, top: actualTop },
        { direction, left: dir === "rtl" ? leftRtl : leftLtr, top },
        `${dir} ${direction}-${intrinsicAlign}`,
      );
    }
  }
});

test("body에 포털된 fixed 요소는 뷰포트 원점을 사용한다", (t) => {
  const body = {
    parentElement: null,
    matches: () => false,
    getBoundingClientRect: () => ({ top: -32, left: -12 }),
    clientTop: 3,
    clientLeft: 5,
    scrollTop: 40,
    scrollLeft: 20,
  };
  stubGlobal(t, "document", { body });
  stubGlobal(t, "getComputedStyle", () => ({ transform: "none" }));

  assert.deepEqual(
    getFixedPositionOrigin({
      offsetParent: null,
      parentElement: globalThis.document.body,
    }),
    { top: 0, left: 0 },
  );
});

test("transform이 적용된 dialog와 열린 popover의 원점은 테두리와 스크롤을 보정한다", (t) => {
  stubGlobal(t, "getComputedStyle", (node) => ({ transform: node.transform }));
  for (const topLayer of [":modal", ":popover-open"]) {
    const surface = {
      transform: "matrix(1, 0, 0, 1, 0, 12)",
      parentElement: null,
      matches: (selector) => selector.includes(topLayer),
      getBoundingClientRect: () => ({ top: 80.5, left: 170.25 }),
      clientTop: 3,
      clientLeft: 7,
      scrollTop: 11,
      scrollLeft: 2,
    };
    const wrapper = {
      transform: "none",
      parentElement: surface,
      matches: () => false,
    };
    for (const offsetParent of [surface, null]) {
      const element = { offsetParent, parentElement: wrapper };
      assert.deepEqual(
        getFixedPositionOrigin(element),
        { top: 72.5, left: 175.25 },
        `${topLayer}, offsetParent ${offsetParent ? "있음" : "없음"}`,
      );
      assert.deepEqual(getFixedPositionOrigin(element, 2), {
        top: 32.25,
        left: 90.125,
      });
    }
  }
});

test("포털 달력은 날짜 입력과 달력 내부 클릭만 달력 안으로 처리한다", (t) => {
  stubGlobal(t, "Node", TestNode);
  const dialog = new TestNode("dialog");
  const title = new TestNode("h2", dialog);
  const body = new TestNode("section", dialog);
  const otherInput = new TestNode("input", body);
  const picker = new TestNode("div", body);
  const dateInput = new TestNode("input", picker);
  const calendar = new TestNode("div", dialog);
  const day = new TestNode("button", new TestNode("div", calendar));

  for (const [description, target, expected] of [
    ["날짜 선택 영역", picker, true],
    ["날짜 입력", dateInput, true],
    ["포털 달력", calendar, true],
    ["달력 안 날짜 버튼", day, true],
    ["모달 표면", dialog, false],
    ["모달 본문", body, false],
    ["모달 제목", title, false],
    ["모달의 다른 입력", otherInput, false],
    ["DOM 노드가 아닌 이벤트 대상", {}, false],
  ]) {
    assert.equal(
      isEventTargetInsidePortaledCalendar(picker, calendar, target),
      expected,
      description,
    );
  }
});

test("ProgressIndicator는 RTL 가로 방향키를 반전하고 세로 방향키를 유지한다", (t) => {
  const selector = ".cf-progress-step-button";
  const document = { activeElement: null };
  const node = new TestNode("ul");
  const steps = [false, "disabled", false, "aria-disabled", false].map(
    (disabled) =>
      Object.assign(new TestNode("button", node), {
        closest(query) {
          return query === selector ? this : null;
        },
        hasAttribute: (name) => name === disabled,
        getAttribute: (name) => (name === disabled ? "true" : null),
        focus() {
          document.activeElement = this;
        },
      }),
  );
  node.querySelectorAll = (query) => (query === selector ? steps : []);
  stubGlobal(t, "Element", TestNode);
  stubGlobal(t, "document", document);
  stubGlobal(t, "getComputedStyle", (target) => ({ direction: target.dir }));

  for (const { dir, vertical, forward, backward } of [
    {
      dir: "ltr",
      vertical: false,
      forward: "ArrowRight",
      backward: "ArrowLeft",
    },
    {
      dir: "rtl",
      vertical: false,
      forward: "ArrowLeft",
      backward: "ArrowRight",
    },
    { dir: "rtl", vertical: true, forward: "ArrowDown", backward: "ArrowUp" },
  ]) {
    node.dir = dir;
    for (const [key, start, end] of [
      [forward, 2, 4],
      [backward, 2, 0],
      [forward, 4, 0],
      [backward, 0, 4],
    ]) {
      const target = steps[start];
      target.focus();
      const preventDefault = t.mock.fn();
      progressKeydown(node, { key, target, preventDefault }, vertical);
      assert.equal(preventDefault.mock.callCount(), 1, key);
      assert.equal(document.activeElement, steps[end], `${dir} ${key}`);
    }
  }
});
