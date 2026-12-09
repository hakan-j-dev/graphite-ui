<script lang="ts">
  import Breadcrumb from "graphite-ui/Breadcrumb.svelte";
  import BreadcrumbItem from "graphite-ui/BreadcrumbItem.svelte";
  import OverflowMenu from "graphite-ui/OverflowMenu.svelte";
  import OverflowMenuItem from "graphite-ui/OverflowMenuItem.svelte";
  import Home from "carbon-icons-svelte/lib/Home.svelte";
  let size = $state<"sm" | "md">("md");
  let portalMenu = $state(false);
  let flipped = $state(false);
  let leadingIcon = $state(false);
  let show = $state(true);
  let closes = $state<string[]>([]);
  const ancestors = [
    { id: "home", label: "홈" },
    { id: "manage", label: "관리" },
    { id: "meal", label: "급식" },
    { id: "orders", label: "주문" },
  ];
</script>

<section data-form-spacing="compact">
  <h2 class="type-heading-02">Breadcrumb 넘침 메뉴</h2>
  <p>
    사용처가 경로를 정해 큰 화면은 처음과 끝 두 항목을 유지하고 좁은 화면은 메뉴
    뒤 현재 위치를 표시한다.
  </p>
  <label
    >크기<select aria-label="경로 크기" bind:value={size}
      ><option>md</option><option>sm</option></select
    ></label
  >
  <label><input type="checkbox" bind:checked={portalMenu} />메뉴 포털</label>
  <label><input type="checkbox" bind:checked={flipped} />메뉴 끝 정렬</label>
  <label
    ><input type="checkbox" bind:checked={leadingIcon} />넘침 앞 아이콘</label
  >
  <label><input type="checkbox" bind:checked={show} />경로 표시</label>
  {#if show}
    <div class="hidden md:block" data-testid="breadcrumb-overflow-desktop">
      <Breadcrumb
        {size}
        orientation="horizontal"
        noTrailingSlash
        labelText="전체 경로"
        class="[&>ol]:flex-nowrap"
      >
        <BreadcrumbItem href="#home">홈</BreadcrumbItem>
        <BreadcrumbItem icon={leadingIcon ? Home : undefined}>
          <OverflowMenu
            aria-label="더 많은 경로"
            iconDescription="더 많은 경로"
            {portalMenu}
            {flipped}
            onclose={(event) => (closes = [...closes, event.detail.trigger])}
          >
            {#each ancestors.slice(1) as item (item.id)}<OverflowMenuItem
                href={`#${item.id}`}
                text={item.label}
              />{/each}
          </OverflowMenu>
        </BreadcrumbItem>
        <BreadcrumbItem href="#schedule">일정</BreadcrumbItem>
        <BreadcrumbItem isCurrentPage
          >{#snippet children({ props })}<span {...props}>현재</span
            >{/snippet}</BreadcrumbItem
        >
      </Breadcrumb>
    </div>
    <div class="md:hidden" data-testid="breadcrumb-overflow-mobile">
      <Breadcrumb
        {size}
        orientation="horizontal"
        noTrailingSlash
        labelText="축약 경로"
        class="[&>ol]:flex-nowrap"
      >
        <BreadcrumbItem icon={leadingIcon ? Home : undefined}>
          <OverflowMenu
            aria-label="더 많은 경로"
            iconDescription="더 많은 경로"
            {portalMenu}
            {flipped}
            onclose={(event) => (closes = [...closes, event.detail.trigger])}
          >
            {#each [...ancestors, { id: "schedule", label: "일정" }] as item (item.id)}<OverflowMenuItem
                href={`#${item.id}`}
                text={item.label}
              />{/each}
          </OverflowMenu>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage
          >{#snippet children({ props })}<span {...props}>현재</span
            >{/snippet}</BreadcrumbItem
        >
      </Breadcrumb>
    </div>
  {/if}
  <button type="button" data-testid="breadcrumb-overflow-outside"
    >경로 바깥</button
  >
  <output data-testid="breadcrumb-overflow-state"
    >{JSON.stringify({ closes })}</output
  >
</section>
