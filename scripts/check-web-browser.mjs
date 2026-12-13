// 최신 빌드를 읽도록 새 서버에서 패키지의 브라우저 회귀 검사를 실행한다.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { server } from "./component-preview.mjs";

const tests = [
  "table-actions",
  "search",
  "date-picker",
  "notification",
  "notification-variants",
  "text-input",
  "text-area",
  "time-picker",
  "breadcrumb",
  "breadcrumb-overflow",
  "structured-list",
  "progress-indicator",
  "portal",
  "button",
  "header-menu",
  "header-combined",
  "header-action",
  "header-actions",
  "header-search",
  "ui-shell-nav",
  "link",
  "tabs",
  "tooltip",
  "toggletip",
  "content-switcher",
  "file-uploader",
  "file-uploader-filename",
  "number-input",
  "slider",
  "dropdown",
  "dropdown-portal",
  "accordion",
  "progress-bar",
  "ai-label",
  "contained-list",
  "interaction-audit",
];
try {
  const child = spawn(
    process.execPath,
    ["scripts/check-component-browser.mjs", ...tests],
    { stdio: "inherit" },
  );
  const [code, signal] = await once(child, "exit");
  if (code !== 0) throw new Error("브라우저 검증 실패 " + (signal ?? code));
} finally {
  await server.close();
}
