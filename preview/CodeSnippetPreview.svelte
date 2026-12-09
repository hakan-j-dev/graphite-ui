<script lang="ts">
  import CodeSnippet from "graphite-ui/CodeSnippet.svelte";
  import CodeSnippetSkeleton from "graphite-ui/CodeSnippetSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  let expanded = $state(false),
    wrapText = $state(false),
    hideCopyButton = $state(false),
    disabled = $state(false),
    skeleton = $state(false),
    short = $state(false),
    showMoreLess = $state(true),
    light = $state(false),
    mounted = $state(true);
  let minCollapsed = $state(3),
    maxCollapsed = $state(4),
    minExpanded = $state(6),
    maxExpanded = $state(10);
  let ref = $state<HTMLPreElement | null>(null),
    copyRef = $state<HTMLButtonElement | null>(null);
  let copied = $state(""),
    events = $state<string[]>([]);
  const longCode = Array.from(
    { length: 24 },
    (_, i) =>
      `const quantity${i + 1} = "도시락 주문 일일 수량과 배송 확인 ${"abcdefghij".repeat(8)}";`,
  ).join("\n");
  const code = $derived(short ? "const quantity = 1;" : longCode);
  const controlClass =
    "bg-field text-text-primary border border-border-strong px-03 py-02";
  function copy(value: string) {
    copied = value;
  }
</script>

<section aria-label="CodeSnippet 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">CodeSnippet · CodeSnippetSkeleton</h2>
  <div data-form-spacing="compact" class="items-start">
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (wrapText = !wrapText)}>자동 줄바꿈 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (hideCopyButton = !hideCopyButton)}>복사 숨김 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (disabled = !disabled)}>비활성 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (expanded = !expanded)}>외부 펼침 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (short = !short)}
      >짧은 내용 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (showMoreLess = !showMoreLess)}>더 보기 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (skeleton = !skeleton)}>스켈레톤 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (light = !light)}
      >레이어 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (mounted = !mounted)}>마운트 전환</Button
    >
    <label
      >접힘 최소 <input
        aria-label="접힘 최소"
        type="number"
        bind:value={minCollapsed}
        class={controlClass}
      /></label
    >
    <label
      >접힘 최대 <input
        aria-label="접힘 최대"
        type="number"
        bind:value={maxCollapsed}
        class={controlClass}
      /></label
    >
    <label
      >펼침 최소 <input
        aria-label="펼침 최소"
        type="number"
        bind:value={minExpanded}
        class={controlClass}
      /></label
    >
    <label
      >펼침 최대 <input
        aria-label="펼침 최대"
        type="number"
        bind:value={maxExpanded}
        class={controlClass}
      /></label
    >
  </div>
  <output data-testid="snippet-state"
    >펼침 {String(expanded)}, 참조 {ref?.tagName ?? "없음"}/{copyRef?.tagName ??
      "없음"}</output
  >
  <output data-testid="snippet-events">{events.join(" | ")}</output>
  <output data-testid="snippet-copied" class="wrap-anywhere">{copied}</output>
  {#if mounted}<CodeSnippet
      id="full-snippet"
      data-testid="full-snippet"
      type="multi"
      {code}
      {copy}
      {wrapText}
      {hideCopyButton}
      {disabled}
      {skeleton}
      {light}
      {showMoreLess}
      minCollapsedNumberOfRows={minCollapsed}
      maxCollapsedNumberOfRows={maxCollapsed}
      minExpandedNumberOfRows={minExpanded}
      maxExpandedNumberOfRows={maxExpanded}
      bind:expanded
      bind:ref
      bind:copyRef
      codeLabel="검증 코드"
      copyButtonDescription="여러 줄 복사"
      showMoreText="펼치기"
      showLessText="접기"
      feedbackTimeout={200}
      onexpand={() => events.push("expand")}
      oncollapse={() => events.push("collapse")}
      oncopy={() => events.push("multi:copy")}
      onclick={() => events.push("multi:click")}
      onmouseentercopybutton={(event) => events.push(event.type)}
      onmouseleavecopybutton={(event) => events.push(event.type)}
    />{/if}
  <CodeSnippet
    id="single-snippet"
    data-testid="single-snippet"
    type="single"
    code={longCode.split("\n")[0]}
    {copy}
    {hideCopyButton}
    {disabled}
    {light}
    copyButtonDescription="한 줄 복사"
    feedbackTimeout={200}
  />
  <p>
    인라인 <CodeSnippet
      id="inline-snippet"
      data-testid="inline-snippet"
      type="inline"
      code="복사 원본"
      {copy}
      {hideCopyButton}
      {disabled}
      {light}
      copyLabel="인라인 복사"
      portalTooltip={false}
      feedbackTimeout={200}
      oncopy={() => events.push("inline:copy")}>표시 내용</CodeSnippet
    > 문장입니다.
  </p>
  <CodeSnippet
    id="slot-snippet"
    data-testid="slot-snippet"
    type="single"
    {copy}
    copyButtonDescription="스니펫 복사"
    feedbackTimeout={200}
    ><span>슬롯 <strong>강조 코드</strong></span></CodeSnippet
  >
  <CodeSnippetSkeleton data-testid="single-skeleton" />
  <CodeSnippetSkeleton data-testid="multi-skeleton" type="multi" />
  <CodeSnippetSkeleton data-testid="inline-skeleton" type="inline" />
</section>
