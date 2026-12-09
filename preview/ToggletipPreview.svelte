<script lang="ts">
  import Toggletip from "graphite-ui/Toggletip.svelte";
  import ToggletipFooter from "graphite-ui/ToggletipFooter.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Link from "graphite-ui/Link.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import type {
    TooltipAlignment,
    TooltipDirection,
  } from "graphite-ui/tooltip-content.js";
  let direction = $state<TooltipDirection>("bottom"),
    align = $state<TooltipAlignment>("center");
  let open = $state(false),
    portal = $state(false),
    mounted = $state(true),
    custom = $state(false),
    modal = $state(false),
    modalTip = $state(false);
  let ref = $state<HTMLButtonElement | null>(null),
    events = $state<string[]>([]),
    actions = $state(0),
    rootClicks = $state(0);
  const controlClass =
    "bg-field text-text-primary border border-border-strong px-03 py-02";
  function log(event: CustomEvent<null>) {
    events.push(`${event.type}:${event.detail}`);
  }
</script>

<section aria-label="Toggletip 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">Toggletip · ToggletipFooter</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      >Toggletip 방향 <select
        aria-label="Toggletip 방향"
        bind:value={direction}
        class={controlClass}
        ><option>bottom</option><option>top</option><option>left</option><option
          >right</option
        ></select
      ></label
    >
    <label
      >Toggletip 정렬 <select
        aria-label="Toggletip 정렬"
        bind:value={align}
        class={controlClass}
        ><option>center</option><option>start</option><option>end</option
        ></select
      ></label
    >
    <Button expressive={true} layout="inline" onclick={() => (portal = !portal)}
      >포털 전환</Button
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
  </div>
  <output data-testid="toggletip-state"
    >열림 {String(open)}, 참조 {ref?.tagName ?? "없음"}, 조작 {actions}, 루트
    클릭 {rootClicks}</output
  >
  <output data-testid="toggletip-events" class="wrap-anywhere"
    >{events.join(" | ")}</output
  >
  <div class="flex justify-center py-12">
    {#if mounted}
      <Toggletip
        {align}
        {direction}
        portalTooltip={portal}
        bind:open
        bind:ref
        labelText="추가 설명"
        iconDescription="추가 설명 열기"
        iconName="custom-toggle-info"
        data-testid="full-toggletip"
        onopen={log}
        onclose={log}
        onclick={() => rootClicks++}
      >
        {#snippet labelTextChildren()}{#if custom}<strong
              >사용자 지정 레이블</strong
            >{:else}추가 설명{/if}{/snippet}
        {#snippet iconChildren()}{#if custom}<Add
              size={16}
              data-testid="custom-toggletip-icon"
            />{:else}<svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg
            >{/if}{/snippet}
        <p>
          클릭으로 연 설명 안에서 링크와 조작을 사용할 수 있습니다. 긴 문구는
          원본의 최대 너비 안에서 줄을 바꿉니다.
        </p>
        <ToggletipFooter data-testid="toggletip-footer">
          <Link
            href="#toggletip-link"
            data-testid="toggletip-link"
            onclick={(event) => {
              event.preventDefault();
              actions++;
            }}>더 알아보기</Link
          >
          <Button
            layout="inline"
            size="small"
            expressive={false}
            onclick={() => actions++}>추가 설명 확인</Button
          >
        </ToggletipFooter>
      </Toggletip>
    {/if}
  </div>
  <Button expressive={true} layout="inline" data-testid="toggletip-outside"
    >설명 바깥 조작</Button
  >
  <Button expressive={true} layout="inline" onclick={() => (modal = true)}
    >대화상자 열기</Button
  >
  <Modal
    bind:open={modal}
    modalHeading="토글 설명 포털 확인"
    passiveModal
    nativeSurface
    automaticScrolling
    iconDescription="대화상자 닫기"
  >
    <div data-form-spacing="compact">
      <p>대화상자 문맥에서는 자동으로 포털을 선택합니다.</p>
      <Toggletip
        bind:open={modalTip}
        labelText="대화상자 설명"
        iconDescription="대화상자 설명 열기"
      >
        <p>대화상자가 닫히면 이 설명도 닫힙니다.</p>
        <ToggletipFooter
          ><Button expressive={true} layout="inline" size="small"
            >대화상자 설명 확인</Button
          ></ToggletipFooter
        >
      </Toggletip>
    </div>
  </Modal>
  <output data-testid="modal-toggletip-state"
    >대화상자 {String(modal)}, 설명 {String(modalTip)}</output
  >
  <Toggletip
    labelText="기본 아이콘"
    iconDescription="기본 토글 정보 아이콘"
    data-testid="default-toggletip"><p>기본 정보 아이콘입니다.</p></Toggletip
  >
</section>
