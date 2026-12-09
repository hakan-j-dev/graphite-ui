<script lang="ts">
  import Modal from "graphite-ui/Modal.svelte";
  import ComposedModal from "graphite-ui/ComposedModal.svelte";
  import ModalHeader from "graphite-ui/ModalHeader.svelte";
  import ModalBody from "graphite-ui/ModalBody.svelte";
  import ModalFooter from "graphite-ui/ModalFooter.svelte";
  import type { ModalSize } from "graphite-ui/modal.js";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  let {
    testCase,
    open = $bindable(true),
    size,
    scrolling = false,
    long = false,
    onevent,
  }: {
    testCase: {
      component: "modal" | "composed";
      mode: string;
      passive?: boolean;
      danger?: boolean;
      footer?: boolean;
    };
    open?: boolean;
    size?: ModalSize;
    scrolling?: boolean;
    long?: boolean;
    onevent?: (event: string) => void;
  } = $props();
  let reverted = $state(false);
  const hasDecorator = $derived(
    !["none", "body", "slug-ai", "slug-generic"].includes(testCase.mode),
  );
  const hasSlug = $derived(
    ["slug-ai", "slug-generic", "both"].includes(testCase.mode),
  );
</script>

{#snippet aiLabel(aiText: string, nested: boolean)}
  <AILabel
    size="xl"
    {aiText}
    slugLabel="생성 정보"
    kind={testCase.mode === "inline" ? "inline" : "default"}
    textLabel={testCase.mode === "inline" ? "생성 정보" : undefined}
    revertActive={testCase.mode === "revert" && !reverted}
    revertLabel="AI 입력 복원"
    onrevertclick={() => {
      reverted = true;
      onevent?.("revert");
    }}
  >
    <AILabelContent>
      <p>설명 본문</p>
      {#if nested}<AILabel size="lg" aiText="N" slugLabel="중첩 정보"
          ><AILabelContent>중첩 설명</AILabelContent></AILabel
        >{/if}
      <AILabelActions
        ><button type="button" onclick={() => onevent?.("explanation-action")}
          >설명 행동</button
        ></AILabelActions
      >
    </AILabelContent>
  </AILabel>
{/snippet}
{#snippet generic()}<button type="button" onclick={() => onevent?.("generic")}
    >일반 장식</button
  >{/snippet}
{#snippet decorator()}
  {#if testCase.mode === "generic"}{@render generic()}{:else if testCase.mode === "wrapper"}<span
      >{@render aiLabel("AI", false)}</span
    >{:else}{@render aiLabel(
      testCase.mode === "both" ? "DECORATOR" : "AI",
      testCase.mode === "nested",
    )}{/if}
{/snippet}
{#snippet slug()}{#if testCase.mode === "slug-generic"}{@render generic()}{:else}{@render aiLabel(
      "SLUG",
      false,
    )}{/if}{/snippet}
{#snippet body()}
  <p>본문</p>
  {#if testCase.mode === "body"}{@render aiLabel("AI", false)}{/if}
  <button type="button" onclick={() => onevent?.("body-action")}
    >본문 조작</button
  >
  {#if long}{#each Array.from({ length: 60 }, (_, index) => index) as index (index)}<p
      >
        모달 스크롤 본문 {index}
      </p>{/each}{/if}
{/snippet}
{#if testCase.component === "modal"}
  <Modal
    bind:open
    {size}
    modalHeading="AI 모달"
    iconDescription="닫기"
    primaryButtonText="확인"
    secondaryButtonText="취소"
    preventCloseOnClickOutside
    passiveModal={testCase.passive}
    danger={testCase.danger}
    hasScrollingContent={scrolling}
    decorator={hasDecorator ? decorator : undefined}
    slug={hasSlug ? slug : undefined}
    onopen={() => onevent?.("open")}
    onclose={(event) => onevent?.(`close:${event.detail.trigger}`)}
    onsubmit={() => onevent?.("submit")}
  >
    {@render body()}
  </Modal>
{:else if testCase.component === "composed"}
  <ComposedModal
    bind:open
    {size}
    aria-label="AI 모달"
    decorator={hasDecorator ? decorator : undefined}
    slug={hasSlug ? slug : undefined}
    onopen={() => onevent?.("open")}
    onclose={(event) => onevent?.(`close:${event.detail.trigger}`)}
    onsubmit={() => onevent?.("submit")}
  >
    <ModalHeader title="AI 모달" iconDescription="닫기" />
    <ModalBody hasScrollingContent={scrolling}>{@render body()}</ModalBody>
    {#if testCase.footer !== false}<ModalFooter
        primaryButtonText="확인"
        secondaryButtonText="취소"
      />{/if}
  </ComposedModal>
{/if}
