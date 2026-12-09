<script lang="ts">
  import Tooltip from "graphite-ui/Tooltip.svelte";
  import TooltipFooter from "graphite-ui/TooltipFooter.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Link from "graphite-ui/Link.svelte";
  import PasswordInput from "graphite-ui/PasswordInput.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import type {
    TooltipAlignment,
    TooltipDirection,
  } from "graphite-ui/tooltip-content.js";
  let direction = $state<TooltipDirection>("bottom");
  let align = $state<TooltipAlignment>("center");
  let open = $state(false),
    portal = $state(false),
    hideIcon = $state(false),
    mounted = $state(true),
    custom = $state(false),
    customFocus = $state(false),
    modal = $state(false),
    modalTip = $state(false);
  let ref = $state<HTMLDivElement | null>(null),
    refIcon = $state<HTMLDivElement | null>(null),
    refTooltip = $state<HTMLDivElement | null>(null);
  let events = $state<string[]>([]),
    actions = $state(0),
    rootClicks = $state(0),
    iconActions = $state(0);
  const controlClass =
    "bg-field text-text-primary border border-border-strong px-03 py-02";
  function log(event: CustomEvent<null>) {
    events.push(`${event.type}:${event.detail}`);
  }
</script>

<section aria-label="Tooltip 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">Tooltip · TooltipFooter</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      >Tooltip 방향 <select
        aria-label="Tooltip 방향"
        bind:value={direction}
        class={controlClass}
        ><option>bottom</option><option>top</option><option>left</option><option
          >right</option
        ></select
      ></label
    >
    <label
      >Tooltip 정렬 <select
        aria-label="Tooltip 정렬"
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
      onclick={() => (hideIcon = !hideIcon)}>아이콘 숨김 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (open = !open)}
      >외부 열기 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (mounted = !mounted)}>마운트 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (custom = !custom)}
      >스니펫 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (customFocus = !customFocus)}>주 포커스 전환</Button
    >
  </div>
  <output data-testid="tooltip-state"
    >열림 {String(open)}, 참조 {ref?.tagName ?? "없음"}/{refIcon?.tagName ??
      "없음"}/{refTooltip?.tagName ?? "없음"}, 조작 {actions}, 루트 클릭 {rootClicks}</output
  >
  <output data-testid="tooltip-events" class="wrap-anywhere"
    >{events.join(" | ")}</output
  >
  <div class="flex justify-center py-12">
    {#if mounted}
      <Tooltip
        {align}
        {direction}
        {hideIcon}
        portalTooltip={portal}
        bind:open
        bind:ref
        bind:refIcon
        bind:refTooltip
        triggerText="상세 정보"
        triggerId="full-tooltip-trigger"
        tooltipId="full-tooltip-content"
        iconDescription="상세 정보 열기"
        iconName="custom-info"
        data-testid="full-tooltip"
        onclick={() => rootClicks++}
        onopen={log}
        onclose={log}
      >
        {#snippet iconChildren()}{#if custom}<Add
              size={16}
              data-testid="custom-tooltip-icon"
            />{:else}<svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg
            >{/if}{/snippet}
        {#snippet triggerTextChildren()}{#if custom}<strong
              >사용자 지정 설명</strong
            >{:else}상세 정보{/if}{/snippet}
        <p>여러 줄의 보충 설명을 읽고 링크와 하단 조작을 사용할 수 있습니다.</p>
        <TooltipFooter
          selectorPrimaryFocus={customFocus ? "[data-custom-focus]" : undefined}
        >
          <Link
            href="#tooltip-link"
            data-testid="tooltip-link"
            onclick={(event) => {
              event.preventDefault();
              actions++;
            }}>더 알아보기</Link
          >
          <Button
            size="small"
            expressive={false}
            layout="inline"
            data-custom-focus
            onclick={() => actions++}>설명 확인</Button
          >
        </TooltipFooter>
      </Tooltip>
    {/if}
  </div>
  <Button expressive={true} layout="inline" data-testid="tooltip-outside"
    >설명 바깥 조작</Button
  >
  <div class="flex flex-wrap items-center gap-05">
    <Button
      expressive={true}
      icon={Add}
      iconDescription="기존 아이콘 설명"
      hasIconOnly
      layout="inline"
      onclick={() => iconActions++}
    />
    <output data-testid="icon-actions">아이콘 실행 {iconActions}</output>
    <PasswordInput
      id="tooltip-password"
      labelText="회귀 비밀번호"
      showPasswordLabel="비밀번호 표시"
      hidePasswordLabel="비밀번호 숨기기"
      value="example"
    />
  </div>
  <Button expressive={true} layout="inline" onclick={() => (modal = true)}
    >대화상자 열기</Button
  >
  <Modal
    bind:open={modal}
    modalHeading="설명 포털 확인"
    passiveModal
    nativeSurface
    automaticScrolling
    iconDescription="대화상자 닫기"
  >
    <div data-form-spacing="compact">
      <p>대화상자 문맥에서는 자동으로 포털을 선택합니다.</p>
      <Tooltip
        bind:open={modalTip}
        triggerText="대화상자 설명"
        tooltipId="modal-tooltip-content"
        triggerId="modal-tooltip-trigger"
        hideIcon
      >
        <p>대화상자가 닫히면 이 설명도 닫힙니다.</p>
        <TooltipFooter
          ><Button
            expressive={true}
            layout="inline"
            size="small"
            onclick={() => actions++}>대화상자 설명 확인</Button
          ></TooltipFooter
        >
      </Tooltip>
    </div>
  </Modal>
  <output data-testid="modal-tooltip-state"
    >대화상자 {String(modal)}, 설명 {String(modalTip)}</output
  >
  <Tooltip
    triggerText="기본 아이콘"
    iconDescription="기본 정보 아이콘"
    data-testid="default-tooltip"><p>기본 정보 아이콘입니다.</p></Tooltip
  >
</section>
