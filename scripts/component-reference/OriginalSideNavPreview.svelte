<script lang="ts">
  import SideNav from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNav.svelte";
  import SideNavItems from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavItems.svelte";
  import SideNavLink from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavLink.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  let isOpen = $state(true);
  let classic = $state(false);
</script>

<!-- 고정 원본의 all.css classic 팔레트를 현재 구현과 실제 브라우저에서 대조한다. -->
<div class="fixed z-9000 inset-bs-0 inset-e-0 bg-layer">
  <label><input type="checkbox" bind:checked={classic} />원본 고전 테마</label>
</div>
<SideNav
  bind:isOpen
  theme={classic ? "classic" : undefined}
  id="original-side-nav"
  ariaLabel="고정 원본 탐색"
>
  <SideNavItems
    ><SideNavLink href="#same" isSelected>원본 현재 링크</SideNavLink
    ><SideNavLink href="#other">원본 다른 링크</SideNavLink></SideNavItems
  >
</SideNav>
