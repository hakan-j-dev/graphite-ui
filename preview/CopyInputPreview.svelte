<script lang="ts">
  import CopyInput from "graphite-ui/CopyInput.svelte";
  import CopyInputSkeleton from "graphite-ui/CopyInputSkeleton.svelte";
  import FluidCopyInputSkeleton from "graphite-ui/FluidCopyInputSkeleton.svelte";
  import FluidForm from "graphite-ui/FluidForm.svelte";
  import Button from "graphite-ui/Button.svelte";
  let value = $state("CareFlow-secret-value"),
    type = $state<"text" | "password">("password"),
    revealMode = $state<"focus" | "hover-focus" | undefined>(undefined),
    size = $state<"sm" | "xl" | undefined>(undefined);
  let inline = $state(false),
    fluid = $state(false),
    disabled = $state(false),
    light = $state(false),
    hideLabel = $state(false),
    selectOnFocus = $state(true),
    custom = $state(false),
    mounted = $state(true);
  let ref = $state<HTMLInputElement | null>(null),
    copied = $state(""),
    events = $state<string[]>([]);
  const controlClass =
    "bg-field text-text-primary border border-border-strong px-03 py-02";
  function copy(text: string) {
    copied = text;
  }
</script>

<section aria-label="CopyInput 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">CopyInput · 일반 및 Fluid Skeleton</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      >입력 종류 <select
        aria-label="복사 입력 종류"
        bind:value={type}
        class={controlClass}
        ><option>password</option><option>text</option></select
      ></label
    >
    <label
      >표시 방식 <select
        aria-label="표시 방식"
        bind:value={revealMode}
        class={controlClass}
        ><option value={undefined}>가림</option><option>focus</option><option
          >hover-focus</option
        ></select
      ></label
    >
    <label
      >입력 크기 <select
        aria-label="복사 입력 크기"
        bind:value={size}
        class={controlClass}
        ><option value={undefined}>기본</option><option>sm</option><option
          >xl</option
        ></select
      ></label
    >
    <Button expressive={true} layout="inline" onclick={() => (inline = !inline)}
      >인라인 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (fluid = !fluid)}
      >Fluid 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (disabled = !disabled)}>비활성 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (light = !light)}
      >레이어 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (hideLabel = !hideLabel)}>레이블 숨김 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (custom = !custom)}
      >레이블 스니펫 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (selectOnFocus = !selectOnFocus)}>선택 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() =>
        (value =
          value === "새 복사 값" ? "CareFlow-secret-value" : "새 복사 값")}
      >값 변경</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (mounted = !mounted)}>마운트 전환</Button
    >
  </div>
  <output data-testid="copy-input-state"
    >값 {value}, 참조 {ref?.tagName ?? "없음"}</output
  >
  <output data-testid="copy-input-copied">{copied}</output>
  <output data-testid="copy-input-events">{events.join(" | ")}</output>
  <form id="copy-input-form" data-form-spacing="compact">
    {#if mounted}<CopyInput
        id="full-copy-input"
        name="copied-field"
        data-testid="full-copy-input"
        bind:ref
        bind:value
        {type}
        {revealMode}
        {size}
        {inline}
        {fluid}
        {disabled}
        {light}
        {hideLabel}
        {selectOnFocus}
        {copy}
        labelText="복사 입력"
        helperText="읽기 전용 복사 값 설명"
        iconDescription="입력 값 복사"
        feedbackTimeout={200}
        onfocus={() => events.push("focus")}
        onblur={() => events.push("blur")}
        onclick={() => events.push("click")}
        oncopy={() => events.push("copy")}
        onmouseentercopybutton={(event) => events.push(event.type)}
        onmouseleavecopybutton={(event) => events.push(event.type)}
      >
        {#snippet labelChildren()}{#if custom}<strong>사용자 레이블</strong
            >{:else}복사 입력{/if}{/snippet}
      </CopyInput>{/if}
    <Button expressive={true} layout="inline" type="reset">폼 초기화</Button>
  </form>
  <Button expressive={true} layout="inline" data-testid="copy-input-outside"
    >입력 바깥 조작</Button
  >
  <FluidForm
    ><CopyInput
      id="context-copy-input"
      value="Fluid 문맥 값"
      labelText="Fluid 문맥"
      helperText="표시하지 않는 설명"
      iconDescription="문맥 값 복사"
      {copy}
    /></FluidForm
  >
  <CopyInputSkeleton data-testid="copy-input-skeleton" />
  <CopyInputSkeleton data-testid="copy-input-hidden-skeleton" hideLabel />
  <FluidCopyInputSkeleton data-testid="fluid-copy-input-skeleton" />
</section>
