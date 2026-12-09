<script lang="ts">
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import Button from "graphite-ui/Button.svelte";
  import SkeletonText from "graphite-ui/SkeletonText.svelte";
  import type { AILabelSize, AILabelAlignment } from "graphite-ui/ai-label.js";
  const sizes: AILabelSize[] = ["mini", "2xs", "xs", "sm", "md", "lg", "xl"];
  const alignments: AILabelAlignment[] = [
    "top",
    "top-start",
    "top-end",
    "bottom",
    "bottom-start",
    "bottom-end",
    "left",
    "left-start",
    "left-end",
    "right",
    "right-start",
    "right-end",
    "top-left",
    "top-right",
    "bottom-left",
    "bottom-right",
    "left-top",
    "left-bottom",
    "right-top",
    "right-bottom",
  ];
  let size = $state<AILabelSize>("xs");
  let kind = $state<"default" | "inline">("default");
  let align = $state<AILabelAlignment>("bottom");
  let autoAlign = $state(true);
  let defaultOpen = $state(false);
  let revertActive = $state(false);
  let border = $state(false);
  let caret = $state(true);
  let dropShadow = $state(false);
  let isTabTip = $state(false);
  let overrideKeyboard = $state(false);
  let overrideBlur = $state(false);
  let overrideRevertClick = $state(false);
  let customGeometry = $state(false);
  let useBoundary = $state(false);
  let highContrast = $state(true);
  let skeleton = $state(false);
  let disabledRevert = $state(false);
  let boundaryRef = $state<HTMLDivElement | null>(null);
  let customAxis = $state(false);
  let alignmentAxisOffset = $state(0);
  let aiText = $state("AI");
  let textLabel = $state("");
  let aiTextLabel = $state("");
  let slugLabel = $state("Show information");
  let as = $state<"span" | "div">("span");
  let long = $state(false);
  let withActions = $state(false);
  let remount = $state(0);
  let revertCount = $state(0);
  let actionCount = $state(0);
  let requests = $state(0);
  let events = $state<string[]>([]);
  let ref = $state<HTMLDivElement | null>(null);
  const record = (value: string) => {
    events = [...events, value];
  };
</script>

{#snippet unusedAIContent()}<p data-testid="unused-ai-content">
    렌더링하지 않는 속성
  </p>{/snippet}

<section data-form-spacing="compact" class="min-inline-0">
  <h2 class="type-heading-02">AI label</h2>
  <p>
    AI가 관여한 내용을 설명하는 원본의 기본·inline·되돌리기 조합을 확인한다.
  </p>
  <div
    data-form-spacing="compact"
    class="grid grid-cols-2 [&_input]:min-inline-0 [&_input]:max-inline-full [&_select]:max-inline-full"
  >
    <label
      >크기<select aria-label="AI 크기" bind:value={size}
        >{#each sizes as value (value)}<option>{value}</option>{/each}</select
      ></label
    >
    <label
      >형태<select aria-label="AI 형태" bind:value={kind}
        ><option>default</option><option>inline</option></select
      ></label
    >
    <label
      >방향<select aria-label="AI 방향" bind:value={align}
        >{#each alignments as value (value)}<option>{value}</option
          >{/each}</select
      ></label
    >
    <label
      >요소<select aria-label="AI 요소" bind:value={as}
        ><option>span</option><option>div</option></select
      ></label
    >
    <label>AI 글자<input aria-label="AI 글자" bind:value={aiText} /></label>
    <label
      >추가 설명<input
        aria-label="AI 추가 설명"
        bind:value={textLabel}
      /></label
    >
    <label
      >이전 추가 설명<input
        aria-label="AI 이전 추가 설명"
        bind:value={aiTextLabel}
      /></label
    >
    <label
      >이전 접근 이름<input
        aria-label="AI 이전 접근 이름"
        bind:value={slugLabel}
      /></label
    >
  </div>
  <div class="flex flex-wrap gap-04">
    <label><input type="checkbox" bind:checked={autoAlign} />자동 배치</label>
    <label><input type="checkbox" bind:checked={defaultOpen} />처음 열기</label>
    <label><input type="checkbox" bind:checked={revertActive} />되돌리기</label>
    <label><input type="checkbox" bind:checked={border} />경계</label>
    <label><input type="checkbox" bind:checked={caret} />화살표</label>
    <label><input type="checkbox" bind:checked={dropShadow} />그림자</label>
    <label><input type="checkbox" bind:checked={isTabTip} />Tab tip</label>
    <label
      ><input type="checkbox" bind:checked={overrideKeyboard} />키보드 콜백 대체</label
    >
    <label
      ><input type="checkbox" bind:checked={overrideBlur} />Blur 콜백 대체</label
    >
    <label
      ><input type="checkbox" bind:checked={overrideRevertClick} />원래 클릭
      콜백 대체</label
    >
    <label
      ><input type="checkbox" bind:checked={customGeometry} />사용자 CSS 간격</label
    >
    <label
      ><input type="checkbox" bind:checked={useBoundary} />배치 경계 지정</label
    >
    <label><input type="checkbox" bind:checked={highContrast} />강조 대비</label
    >
    <label><input type="checkbox" bind:checked={skeleton} />Skeleton 본문</label
    >
    <label
      ><input type="checkbox" bind:checked={disabledRevert} />비활성 되돌리기</label
    >
    <label><input type="checkbox" bind:checked={long} />긴 본문</label>
    <label
      ><input type="checkbox" bind:checked={withActions} />원본 작업 배경 표식</label
    >
    <label
      ><input type="checkbox" bind:checked={customAxis} />정렬 이동 지정</label
    >
    <label
      >정렬 이동<input
        type="number"
        aria-label="AI 정렬 이동"
        bind:value={alignmentAxisOffset}
      /></label
    >
  </div>
  <button
    type="button"
    onclick={() => {
      remount++;
      events = [];
      requests = 0;
    }}>다시 만들기</button
  >
  <div
    bind:this={boundaryRef}
    data-testid="ai-stage"
    class="relative flex items-center justify-center overflow-hidden py-12 min-block-(--cds-grid-gutter)"
  >
    {#key remount}
      <AILabel
        {size}
        {kind}
        {align}
        {autoAlign}
        {defaultOpen}
        {revertActive}
        {border}
        {caret}
        {dropShadow}
        {isTabTip}
        {aiText}
        {textLabel}
        {aiTextLabel}
        {slugLabel}
        {as}
        {highContrast}
        disabled={disabledRevert}
        alignmentAxisOffset={customAxis ? alignmentAxisOffset : undefined}
        autoAlignBoundary={useBoundary && boundaryRef ? boundaryRef : undefined}
        style={customGeometry
          ? "--cds-popover-offset:var(--cds-spacing-06);--cds-popover-caret-height:var(--cds-spacing-03);"
          : undefined}
        id="ai-inner-root"
        class="custom-ai-outer"
        title="내부 루트"
        aria-label="사용자 지정 설명"
        revertLabel="AI 입력으로 되돌리기"
        data-testid="ai-inner-root"
        bind:ref
        onrevertclick={() => {
          revertCount++;
          record("revert");
        }}
        onclick={overrideRevertClick
          ? () => {
              record("native-click");
            }
          : undefined}
        onrequestclose={() => {
          requests++;
          record("request");
        }}
        onkeydown={overrideKeyboard
          ? (event) => {
              record(`key:${event.key}`);
            }
          : undefined}
        onblur={overrideBlur
          ? () => {
              record("blur");
            }
          : undefined}
        AILabelContent={unusedAIContent}
      >
        <AILabelContent
          class={withActions ? "cf-ai-label-content--with-actions" : ""}
          id="ignored-content-id"
          title="전달하지 않는 본문 속성"
        >
          <h3 class="type-heading-02">AI 생성 정보</h3>
          {#if skeleton}<SkeletonText data-testid="ai-skeleton" />{/if}
          <p>
            {long
              ? "이 설명은 AI가 작성한 결과와 사용자가 검토할 수 있는 근거를 길게 제공한다. ".repeat(
                  4,
                )
              : "AI가 이 내용을 작성했다. 결과를 확인하고 수정하거나 적용할 수 있다."}
          </p>
          <a href="#ai-outside">근거 보기</a>
          <input aria-label="AI 본문 입력" value="수정 가능한 내용" />
          <AILabelActions
            id="ignored-actions-id"
            title="전달하지 않는 작업 속성"
          >
            <Button
              kind="primary"
              size="small"
              layout="inline"
              onclick={() => {
                actionCount++;
                record("apply");
              }}>적용</Button
            >
            <Button
              kind="ghost"
              size="small"
              layout="inline"
              onclick={() => {
                actionCount++;
                record("edit");
              }}>수정</Button
            >
          </AILabelActions>
        </AILabelContent>
      </AILabel>
    {/key}
  </div>
  <button id="ai-outside" data-testid="ai-outside" type="button">설명 밖</button
  >
  <output data-testid="ai-state"
    >참조 {ref?.tagName ?? "없음"} / 되돌리기 {revertCount} / 작업 {actionCount} /
    닫기 요청 {requests}</output
  >
  <output data-testid="ai-events">{events.join(" | ")}</output>
  <div class="flex flex-wrap items-center gap-05" data-testid="ai-sizes">
    {#each sizes as selected (selected)}
      <div data-size={selected} class="flex flex-col items-start gap-03">
        <AILabel size={selected}
          ><AILabelContent><p>{selected} 크기</p></AILabelContent></AILabel
        >
        <AILabel size={selected} kind="inline" textLabel="생성된 내용"
          ><AILabelContent><p>{selected} inline</p></AILabelContent></AILabel
        >
      </div>
    {/each}
  </div>
  <div data-testid="ai-standalone">
    <AILabelContent id="ignored-standalone-id"><p>독립 본문</p></AILabelContent
    ><AILabelActions id="ignored-standalone-actions"
      ><span>독립 작업</span></AILabelActions
    >
  </div>
</section>
