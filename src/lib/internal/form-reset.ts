// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 브라우저가 폼을 초기화한 다음 소유 폼의 입력 상태를 바인딩에 반영한다.
import { addPooledListener } from "../portal/portal.js";

export function formReset(
  node:
    | HTMLInputElement
    | HTMLSelectElement
    | HTMLTextAreaElement
    | HTMLFieldSetElement,
  onReset: () => void,
) {
  let callback = onReset;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const removeListener =
    typeof window === "undefined"
      ? () => {}
      : addPooledListener(
          "reset",
          (event) => {
            if (!node.form || event.target !== node.form) return;
            clearTimeout(timeout);
            timeout = setTimeout(() => {
              if (!event.defaultPrevented) callback();
            });
          },
          true,
        );
  return {
    update(next: () => void) {
      callback = next;
    },
    destroy() {
      clearTimeout(timeout);
      removeListener();
    },
  };
}
