import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const projectRoot =
  process.env.CAREFLOW_REPO_ROOT ??
  fileURLToPath(new URL("../../", import.meta.url));
const require = createRequire(resolve(projectRoot, "package.json"));
const ts = require("typescript");
const source = async (name) => {
  const text = await readFile(
    resolve(
      projectRoot,
      `references/carbon-reference/upstream/${name}-react-1.118.0.tsx`,
    ),
    "utf8",
  );
  return ts.createSourceFile(
    `${name}.tsx`,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
};
const descendants = (root, predicate) => {
  const found = [];
  const visit = (node) => {
    if (predicate(node)) found.push(node);
    ts.forEachChild(node, visit);
  };
  visit(root);
  return found;
};

test("고정 Form story의 AI 범위는 장식을 명시적으로 받는 아홉 입력이고 Checkbox는 일반 입력이다", async () => {
  const story = await source("form-stories");
  const tagged = descendants(
    story,
    (node) => ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node),
  );
  const usesShared = (node) =>
    node.attributes.properties.some(
      (property) =>
        ts.isJsxSpreadAttribute(property) &&
        ["sharedProps", "listBoxProps"].includes(
          property.expression.getText(story),
        ),
    );
  assert.deepEqual(
    [
      ...new Set(
        tagged.filter(usesShared).map((node) => node.tagName.getText(story)),
      ),
    ].sort(),
    [
      "TextInput",
      "TextArea",
      "NumberInput",
      "DatePickerInput",
      "Dropdown",
      "ComboBox",
      "MultiSelect",
      "FilterableMultiSelect",
      "Select",
    ].sort(),
  );
  for (const name of [
    "Search",
    "PasswordInput",
    "Checkbox",
    "RadioButtonGroup",
  ]) {
    const instances = tagged.filter(
      (node) => node.tagName.getText(story) === name,
    );
    assert.ok(instances.length > 0, `${name} 원본 예시 존재`);
    assert.ok(
      instances.every((node) => !usesShared(node)),
      `${name}에는 공통 decorator를 전달하지 않는다`,
    );
  }
  const variables = descendants(story, ts.isVariableDeclaration);
  const shared = variables.find(
    (node) => node.name.getText(story) === "sharedProps",
  );
  assert.match(
    shared.initializer.getText(story),
    /decorator\s*\?\s*\{\s*decorator\s*\}\s*:\s*\{\}/,
  );
  const listBox = variables.find(
    (node) => node.name.getText(story) === "listBoxProps",
  );
  assert.ok(
    listBox.initializer.properties.some(
      (node) =>
        ts.isSpreadAssignment(node) &&
        node.expression.getText(story) === "sharedProps",
    ),
  );
});

test("고정 Form과 FormGroup은 AI 값·decorator·복원 상태를 소유하지 않는다", async () => {
  const form = await source("form");
  const props = descendants(form, ts.isTypeAliasDeclaration).find(
    (node) => node.name.text === "FormProps",
  );
  assert.equal(props.type.getText(form), "ComponentProps<'form'>");
  const group = await source("form-group");
  const groupProps = descendants(group, ts.isInterfaceDeclaration).find(
    (node) => node.name.text === "FormGroupProps",
  );
  assert.deepEqual(
    groupProps.members.map((node) => node.name.getText(group)).sort(),
    [
      "children",
      "className",
      "disabled",
      "invalid",
      "legendId",
      "legendText",
      "message",
      "messageText",
    ].sort(),
  );
});
