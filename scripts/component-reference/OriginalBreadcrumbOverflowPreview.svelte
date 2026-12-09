<script lang="ts">
  import Breadcrumb from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Breadcrumb/Breadcrumb.svelte";
  import BreadcrumbItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Breadcrumb/BreadcrumbItem.svelte";
  import OverflowMenu from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/OverflowMenu/OverflowMenu.svelte";
  import OverflowMenuItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/OverflowMenu/OverflowMenuItem.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  let size = $state<"sm" | "md">("md");
</script>

<section data-form-spacing="compact">
  <h2 class="type-heading-02">고정 Svelte 경로와 넘침 메뉴</h2>
  <label
    >크기<select aria-label="경로 크기" bind:value={size}
      ><option>md</option><option>sm</option></select
    ></label
  >
  <Breadcrumb
    {size}
    orientation="horizontal"
    noTrailingSlash
    labelText="원본 경로"
  >
    <BreadcrumbItem href="#home">홈</BreadcrumbItem>
    <BreadcrumbItem>
      <OverflowMenu aria-label="더 많은 경로" iconDescription="더 많은 경로"
        ><OverflowMenuItem href="#manage" text="관리" /><OverflowMenuItem
          href="#meal"
          text="급식"
        /></OverflowMenu
      >
    </BreadcrumbItem>
    <BreadcrumbItem href="#schedule">일정</BreadcrumbItem>
    <BreadcrumbItem isCurrentPage>현재</BreadcrumbItem>
  </Breadcrumb>
</section>
