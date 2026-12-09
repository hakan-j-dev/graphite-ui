<script lang="ts">
  import HeaderAction from "graphite-ui/HeaderAction.svelte";
  import HeaderPanelLinks from "graphite-ui/HeaderPanelLinks.svelte";
  import HeaderPanelLink from "graphite-ui/HeaderPanelLink.svelte";
  import HeaderPanelDivider from "graphite-ui/HeaderPanelDivider.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import { resolveDuration } from "@carbon/motion";
  let open = $state(false),
    preventOutside = $state(false),
    custom = $state(false),
    text = $state(false),
    mounted = $state(true),
    animated = $state(false);
  let ref = $state<HTMLButtonElement | null>(null);
  let events = $state<unknown[]>([]),
    panelClicks = $state(0);
</script>

<section aria-label="원본 HeaderAction 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">HeaderAction</h2>
  <label
    ><input type="checkbox" bind:checked={preventOutside} />바깥 닫기 차단</label
  >
  <label
    ><input type="checkbox" bind:checked={custom} />아이콘과 문구 snippet</label
  >
  <label><input type="checkbox" bind:checked={text} />텍스트 행동</label>
  <label><input type="checkbox" bind:checked={animated} />패널 slide</label>
  <label><input type="checkbox" bind:checked={mounted} />행동 표시</label>
  <output class="block wrap-anywhere" data-testid="header-action-state"
    >{JSON.stringify({ open, ref: !!ref, events, panelClicks })}</output
  >
  <div
    class="flex items-center bg-background text-text-primary"
    data-testid="header-action-frame"
  >
    {#if mounted}
      <HeaderAction
        id="preview-source-action"
        bind:isOpen={open}
        bind:ref
        data-testid="source-action"
        data-native="preserved"
        style="--header-caller-value:preserved"
        iconDescription="작업 전환"
        text={text ? "도구" : undefined}
        textChildren={custom ? textSnippet : undefined}
        iconChildren={custom ? iconSnippet : undefined}
        closeIconChildren={custom ? closeSnippet : undefined}
        preventCloseOnClickOutside={preventOutside}
        transition={animated
          ? { duration: Number.parseFloat(resolveDuration("fast-02")) }
          : false}
        onopen={(event) =>
          events.push({ type: event.type, ...event.detail, open })}
        onclose={(event) =>
          events.push({ type: event.type, ...event.detail, open })}
        onclick={() => events.push({ type: "click", open })}
      >
        <HeaderPanelLinks>
          <HeaderPanelLink
            href="#first-action"
            onclick={(event) => {
              event.preventDefault();
              panelClicks++;
            }}>패널 링크</HeaderPanelLink
          >
          <HeaderPanelDivider>다른 서비스</HeaderPanelDivider>
          <HeaderPanelLink href="#second-action">다른 링크</HeaderPanelLink>
        </HeaderPanelLinks>
      </HeaderAction>
    {/if}
  </div>
  {#snippet textSnippet()}<span data-testid="action-custom-text"
      >사용자 문구</span
    >{/snippet}
  {#snippet iconSnippet()}<Information
      size={20}
      data-testid="action-custom-icon"
    />{/snippet}
  {#snippet closeSnippet()}<Checkmark
      size={20}
      data-testid="action-custom-close"
    />{/snippet}
  <Button
    expressive
    layout="inline"
    onclick={() => {
      open = true;
    }}>외부에서 열기</Button
  >
  <Button
    expressive
    layout="inline"
    onclick={() => {
      open = false;
    }}>외부에서 닫기</Button
  >
  <Button expressive layout="inline" onclick={() => ref?.focus()}
    >참조 포커스</Button
  >
  <button
    type="button"
    class="block inline-max"
    data-testid="source-action-outside">패널 밖 조작</button
  >
</section>
