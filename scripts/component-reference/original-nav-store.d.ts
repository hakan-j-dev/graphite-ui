import "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/nav-store.js";

// 고정 원본의 JS에는 있고 배포 d.ts에는 빠진 세 export를 비교 예시에서만 보완한다.
declare module "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/nav-store.js" {
  export const isHeaderRendered: import("svelte/store").Writable<boolean>;
  export const hamburgerMenuRef: import("svelte/store").Writable<HTMLButtonElement | null>;
  export const sideNavWidth: import("svelte/store").Writable<
    number | undefined
  >;
}
