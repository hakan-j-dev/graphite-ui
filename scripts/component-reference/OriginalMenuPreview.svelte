<script lang="ts">
  import Menu from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Menu/Menu.svelte";
  import MenuItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Menu/MenuItem.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/white.css";
  let anchor = $state<HTMLButtonElement | null>(null);
  let open = $state(false);
</script>

<!-- 고정 원본의 좁은 화면 하위 메뉴 위치를 확인하는 비교용 화면이다. -->
<button
  type="button"
  bind:this={anchor}
  onclick={() => {
    open = !open;
  }}>고정 원본 메뉴 열기</button
>
<Menu
  {anchor}
  bind:open
  intrinsicWidth
  intrinsicAlign="start"
  labelText="고정 원본 메뉴"
>
  <MenuItem labelText="기본 항목" />
  <MenuItem
    labelText="매우 긴 메뉴 이름이 여러 번 반복되는 전체 이름을 노출하는 항목"
  />
  <MenuItem labelText="원본 하위 메뉴"
    ><MenuItem labelText="원본 하위 항목" /></MenuItem
  >
</Menu>
