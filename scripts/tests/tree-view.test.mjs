import assert from "node:assert/strict";
import test from "node:test";
import {
  flattenTree,
  resolveChecks,
  selectionUnit,
  toggleCheck,
} from "graphite-ui/tree-view.js";

const nodes = [
  {
    id: "root",
    text: "부모",
    nodes: [
      { id: 0, text: "숫자 0" },
      { id: "branch", text: "가지", nodes: [{ id: "child", text: "자식" }] },
      {
        id: "disabled",
        text: "비활성",
        disabled: true,
        nodes: [{ id: "excluded", text: "제외" }],
      },
    ],
  },
  { id: "lazy", text: "지연 로딩", hasChildren: true },
];

test("체크된 부모는 비활성 하위 트리를 건너뛰고 자식에 전파한다", () => {
  assert.deepEqual(resolveChecks(nodes, ["root"], true), {
    checkedIds: ["root", 0, "branch", "child"],
    indeterminateIds: [],
  });
});
test("일부 자식의 체크는 조상에 부분 상태를 만든다", () => {
  assert.deepEqual(resolveChecks(nodes, ["child"], true), {
    checkedIds: ["branch", "child"],
    indeterminateIds: ["root"],
  });
});
test("자식 해제는 부모의 체크 씨앗을 제거해 다시 전파되지 않는다", () => {
  const current = resolveChecks(nodes, ["root"], true).checkedIds;
  assert.deepEqual(
    resolveChecks(nodes, toggleCheck(nodes, current, 0, false, true), true),
    {
      checkedIds: ["branch", "child"],
      indeterminateIds: ["root"],
    },
  );
});
test("노드별 체크는 조상을 바꾸지 않고 사라진 식별자와 중복을 정리한다", () => {
  assert.deepEqual(
    resolveChecks(nodes, ["child", "missing", "child", 0], false),
    {
      checkedIds: ["child", 0],
      indeterminateIds: [],
    },
  );
});
test("다중 선택 범위는 node, shallow, deep을 구분하고 비활성 하위 트리를 제외한다", () => {
  assert.deepEqual(selectionUnit(nodes[0], "node"), ["root"]);
  assert.deepEqual(selectionUnit(nodes[0], "shallow"), ["root", 0, "branch"]);
  assert.deepEqual(selectionUnit(nodes[0], "deep"), [
    "root",
    0,
    "branch",
    "child",
  ]);
});
test("펼친 계층의 행 위치는 전체 형제 수와 원래 식별자 타입을 보존한다", () => {
  const rows = flattenTree(nodes, new Set(["root"]));
  assert.deepEqual(
    rows.map((row) => row.node.id),
    ["root", 0, "branch", "disabled", "lazy"],
  );
  assert.deepEqual(rows[1], {
    node: nodes[0].nodes[0],
    level: 2,
    posinset: 1,
    setsize: 3,
    parentId: "root",
  });
});
