<script lang="ts">
  import CopyButton from "graphite-ui/CopyButton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import PortalTooltip from "graphite-ui/PortalTooltip.svelte";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "graphite-ui/floating-position.js";
  let size = $state<"sm" | "md" | "lg" | "xl">("md");
  let kind = $state<"primary" | "ghost">("primary");
  let direction = $state<FloatingDirection>("bottom");
  let align = $state<FloatingAlignment>("center");
  let portal = $state(true),
    mounted = $state(true),
    disabled = $state(false),
    custom = $state(false),
    modal = $state(false);
  let ref = $state<HTMLButtonElement | null>(null);
  let definitionAnchor = $state<HTMLButtonElement | null>(null);
  let definitionOpen = $state(false),
    definitionCount = $state(0);
  let events = $state<string[]>([]),
    calls = $state(0),
    copied = $state("");
  let settle: ((error?: boolean) => void) | undefined;
  const controlClass =
    "bg-field text-text-primary border border-border-strong px-03 py-02";
  function copy(text: string) {
    calls++;
    copied = text;
    return new Promise<void>((resolve, reject) => {
      settle = (error) => (error ? reject(new Error("복사 거절")) : resolve());
    });
  }
  function animation(event: AnimationEvent) {
    events.push(
      `${event.type}:${event.animationName}:${event.pseudoElement}:${event.elapsedTime}`,
    );
  }
</script>

<section aria-label="CopyButton 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">CopyButton</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      >크기 <select
        aria-label="복사 크기"
        bind:value={size}
        class={controlClass}
        ><option>sm</option><option>md</option><option>lg</option><option
          >xl</option
        ></select
      ></label
    >
    <label
      >종류 <select
        aria-label="복사 종류"
        bind:value={kind}
        class={controlClass}
        ><option>primary</option><option>ghost</option></select
      ></label
    >
    <label
      >위치 <select
        aria-label="복사 위치"
        bind:value={direction}
        class={controlClass}
        ><option>bottom</option><option>top</option><option>left</option><option
          >right</option
        ></select
      ></label
    >
    <label
      >정렬 <select
        aria-label="복사 정렬"
        bind:value={align}
        class={controlClass}
        ><option>center</option><option>start</option><option>end</option
        ></select
      ></label
    >
    <Button expressive={true} layout="inline" onclick={() => (portal = !portal)}
      >포털 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (disabled = !disabled)}>비활성 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (custom = !custom)}
      >피드백 아이콘 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (mounted = !mounted)}>마운트 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => settle?.()}
      >복사 성공</Button
    >
    <Button expressive={true} layout="inline" onclick={() => settle?.(true)}
      >복사 실패</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (events = [])}
      >기록 지우기</Button
    >
  </div>
  <output data-testid="copy-state"
    >호출 {calls}, 값 {copied}, 참조 {ref?.tagName ?? "없음"}</output
  >
  <output data-testid="copy-events" class="wrap-anywhere"
    >{events.join(" | ")}</output
  >
  <div class="flex justify-center py-10">
    {#if mounted}<CopyButton
        id="full-copy"
        bind:ref
        {size}
        {kind}
        {disabled}
        {copy}
        text="CareFlow 복사 값"
        portalTooltip={portal}
        tooltipPosition={direction}
        tooltipAlignment={align}
        feedbackTimeout={300}
        feedback="복사 완료"
        errorFeedback="복사 실패 알림"
        iconDescription="검증 복사"
        feedbackIcon={custom ? Checkmark : undefined}
        onclick={() => events.push("click")}
        oncopy={(event) => events.push(`${event.type}:${event.detail}`)}
        oncopyerror={(event) =>
          events.push(`${event.type}:${String(event.detail.error)}`)}
        onanimationstart={animation}
        onanimationend={animation}
        onanimationcancel={animation}
        onfocus={() => events.push("focus")}
        onblur={() => events.push("blur")}
      />{/if}
  </div>
  <CopyButton
    id="copy-adjacent"
    iconDescription="인접 복사"
    copy={() => {}}
    feedbackTimeout={200}
  />
  <CopyButton
    id="copy-native"
    iconDescription="클립보드 복사"
    text="native-clipboard-value"
    feedbackTimeout={200}
    oncopy={() => events.push("native:copy")}
    oncopyerror={() => events.push("native:error")}
  />
  <CopyButton
    id="copy-empty"
    iconDescription="값 없는 복사"
    feedbackTimeout={200}
    oncopy={() => events.push("empty:copy")}
  />
  <Button expressive={true} layout="inline" data-testid="copy-outside"
    >복사 바깥 조작</Button
  >
  <Button expressive={true} layout="inline" onclick={() => (modal = true)}
    >대화상자 열기</Button
  >
  <Modal
    bind:open={modal}
    modalHeading="복사 대화상자"
    passiveModal
    nativeSurface
    automaticScrolling
    iconDescription="대화상자 닫기"
  >
    <CopyButton
      id="copy-modal"
      iconDescription="대화상자 복사"
      {copy}
      text="modal-value"
      feedback="대화상자 복사 완료"
      feedbackTimeout={300}
    />
  </Modal>
  <button
    type="button"
    bind:this={definitionAnchor}
    class={controlClass}
    onclick={() => (definitionOpen = !definitionOpen)}
    >Definition 포털 전환</button
  >
  <PortalTooltip
    anchor={definitionAnchor}
    open={definitionOpen}
    tooltipType="definition"
    direction="top"
  >
    <button
      type="button"
      data-testid="definition-action"
      class="text-link-inverse underline"
      onclick={() => definitionCount++}>설명 안 조작</button
    >
  </PortalTooltip>
  <output data-testid="definition-count">{definitionCount}</output>
</section>
