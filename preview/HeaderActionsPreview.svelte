<script lang="ts">
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import HeaderActionLink from "graphite-ui/HeaderActionLink.svelte";
  import HeaderGlobalAction from "graphite-ui/HeaderGlobalAction.svelte";
  import HeaderPanelDivider from "graphite-ui/HeaderPanelDivider.svelte";
  import HeaderPanelLink from "graphite-ui/HeaderPanelLink.svelte";
  import HeaderPanelLinks from "graphite-ui/HeaderPanelLinks.svelte";
  import BadgeIndicator from "graphite-ui/BadgeIndicator.svelte";
  import Button from "graphite-ui/Button.svelte";
  let active = $state(false);
  let disabled = $state(false);
  let badgeVisible = $state(false);
  let loading = $state(false);
  let clicks = $state(0);
  let linkClicks = $state(0);
  let current = $state(false);
  let actionRef = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
  let linkRef = $state<HTMLAnchorElement | null>(null);
</script>

<section
  aria-label="헤더 행동과 패널 링크 전체 계약"
  data-form-spacing="compact"
>
  <h2 class="type-heading-02">
    HeaderGlobalAction · HeaderActionLink · HeaderPanel
  </h2>
  <div class="flex flex-wrap gap-05">
    <label><input type="checkbox" bind:checked={active} />활성 도구</label>
    <label><input type="checkbox" bind:checked={disabled} />비활성 도구</label>
    <label><input type="checkbox" bind:checked={badgeVisible} />배지 표시</label
    >
    <label><input type="checkbox" bind:checked={loading} />도구 처리 중</label>
    <label
      ><input type="checkbox" bind:checked={current} />현재 페이지 표시</label
    >
  </div>
  <output class="block wrap-anywhere" data-testid="header-action-events"
    >{JSON.stringify({ clicks, linkClicks })}</output
  >
  <div
    class="flex bg-background text-text-primary border border-border-subtle block-size-lg"
    data-testid="header-actions"
  >
    <HeaderGlobalAction
      isActive={active}
      {disabled}
      {loading}
      icon={Information}
      iconDescription="전체 전역 도구"
      bind:ref={actionRef}
      data-testid="header-global"
      style="--header-caller-value:preserved"
      onclick={() => clicks++}
      badge={badgeVisible ? badge : undefined}
    />
    <HeaderActionLink
      linkIsActive={active}
      icon={Information}
      href="#header-actions-end"
      aria-label="전역 링크"
      target="_blank"
      bind:ref={linkRef}
      data-testid="header-link"
      style="--header-caller-value:preserved"
      onclick={(event) => {
        event.preventDefault();
        linkClicks++;
      }}
    />

    <HeaderGlobalAction
      isActive={active}
      iconDescription="아이콘 생략 도구"
      data-testid="header-custom"
    />
  </div>
  {#snippet badge()}<BadgeIndicator
      count={3}
      data-testid="header-badge"
    />{/snippet}
  <Button
    expressive
    layout="inline"
    onclick={() => {
      actionRef?.focus();
    }}>도구 참조 포커스</Button
  >
  <Button
    expressive
    layout="inline"
    onclick={() => {
      linkRef?.focus();
    }}>링크 참조 포커스</Button
  >
  <button type="button" id="header-actions-end">헤더 검증 다음 행동</button>
  <nav
    aria-label="공용 패널 링크"
    class="bg-layer text-text-secondary inline-(--header-panel-width,16rem)"
    data-testid="header-panel-list"
  >
    <HeaderPanelLinks>
      <HeaderPanelLink
        href="#first"
        aria-current={current ? "page" : undefined}
        data-testid="header-panel-first">첫째 링크</HeaderPanelLink
      >
      <HeaderPanelDivider>관련 서비스</HeaderPanelDivider>
      <HeaderPanelLink
        href="https://example.com"
        target="_blank"
        data-testid="header-panel-external">외부 링크</HeaderPanelLink
      >
      <HeaderPanelDivider />
      <HeaderPanelLink data-testid="header-panel-empty"
        >주소 없는 링크</HeaderPanelLink
      >
    </HeaderPanelLinks>
  </nav>
</section>
