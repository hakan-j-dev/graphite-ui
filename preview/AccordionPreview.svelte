<script lang="ts">
  import Accordion from "graphite-ui/Accordion.svelte";
  import AccordionItem from "graphite-ui/AccordionItem.svelte";
  import AccordionSkeleton from "graphite-ui/AccordionSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import type {
    AccordionAlign,
    AccordionSize,
    AccordionType,
  } from "graphite-ui/accordion-context.js";

  let firstOpen = $state(false);
  let secondOpen = $state(false);
  let disabled = $state(false);
  let itemDisabled = $state(true);
  let type = $state<AccordionType>("multiple");
  let align = $state<AccordionAlign>("end");
  let size = $state<AccordionSize>("md");
  let flush = $state(false);
  let skeleton = $state(false);
  let extraItems = $state<number[]>([]);
  let nextId = 1;
  let firstRef = $state<HTMLButtonElement | null>(null);
  let lazyText = $state("");
  let toggleCount = $state(0);
  let lastToggle = $state("없음");
  let rootClicks = $state(0);
  let keyEvents = $state(0);

  function record(label: string, event: CustomEvent<{ open: boolean }>) {
    toggleCount += 1;
    lastToggle = `${label}: ${event.detail.open ? "열림" : "닫힘"}`;
  }
</script>

<div class="grid min-inline-0 gap-09">
  <section
    class="grid min-inline-0 gap-06"
    aria-labelledby="accordion-controls-title"
  >
    <h2 id="accordion-controls-title" class="type-heading-03">
      상태와 공개 API
    </h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (type = type === "multiple" ? "single" : "multiple")}
        >모드: {type}</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (disabled = !disabled)}
        >그룹 {disabled ? "활성화" : "비활성화"}</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (firstOpen = !firstOpen)}>첫 항목 외부 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (secondOpen = !secondOpen)}>둘째 항목 외부 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => firstRef?.focus()}>첫 제목으로 포커스</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (align = align === "end" ? "start" : "end")}
        >아이콘: {align}</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (flush = !flush)}
        >Flush: {flush ? "켜짐" : "꺼짐"}</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() =>
          (size =
            size === "sm"
              ? "md"
              : size === "md"
                ? "lg"
                : size === "lg"
                  ? "xl"
                  : "sm")}>크기: {size}</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (extraItems = [...extraItems, nextId++])}
        >동적 항목 추가</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        disabled={extraItems.length === 0}
        onclick={() => (extraItems = extraItems.slice(0, -1))}
        >동적 항목 제거</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (itemDisabled = !itemDisabled)}
        >개별 항목 {itemDisabled ? "활성화" : "비활성화"}</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        kind="tertiary"
        onclick={() => (skeleton = !skeleton)}
        >Skeleton: {skeleton ? "켜짐" : "꺼짐"}</Button
      >
    </div>
    <p class="type-body-01" data-testid="accordion-state">
      첫째 {firstOpen ? "열림" : "닫힘"} / 둘째 {secondOpen ? "열림" : "닫힘"} / toggle
      {toggleCount}회 / {lastToggle} / 루트 클릭 {rootClicks}회 / 키 입력 {keyEvents}회
    </p>
    <Accordion
      {type}
      {align}
      {size}
      {flush}
      {disabled}
      {skeleton}
      data-testid="interactive-accordion"
      onclick={() => (rootClicks += 1)}
    >
      <AccordionItem
        id="controlled-first"
        title="첫 번째 항목"
        bind:open={firstOpen}
        bind:ref={firstRef}
        ontoggle={(event) => record("첫째", event)}
        onkeydown={() => (keyEvents += 1)}
      >
        <p>
          첫 항목은 open 바인딩과 외부 제어, 버튼 참조와 이벤트 전달을 함께
          확인합니다.
        </p>
        <a
          class="type-body-01 text-link-primary underline"
          href="#accordion-sizes">크기별 예시로 이동</a
        >
      </AccordionItem>
      <AccordionItem
        id="controlled-second"
        bind:open={secondOpen}
        ontoggle={(event) => record("둘째", event)}
      >
        {#snippet titleChildren()}<span>둘째 항목의 사용자 지정 제목</span
          >{/snippet}
        <p>
          제목 스니펫을 사용합니다. 여러 항목을 펼친 뒤 single로 전환하면 첫
          번째 열린 항목만 남습니다.
        </p>
      </AccordionItem>
      <AccordionItem
        title="처음부터 비활성인 항목"
        bind:disabled={itemDisabled}
      >
        <p>
          그룹을 활성화해도 처음부터 비활성인 항목은 스스로 활성화되지 않습니다.
        </p>
      </AccordionItem>
      <AccordionItem
        title="지연 마운트와 입력 유지"
        lazy
        data-testid="lazy-accordion-item"
      >
        <div data-form-spacing="contained">
          <label class="type-label-01 grid gap-03"
            >보존할 입력
            <input
              class="type-body-compact-01 block-08 border-0 border-b border-border-strong bg-field px-05 text-text-primary outline-2 -outline-offset-2 outline-transparent focus:outline-focus"
              bind:value={lazyText}
              data-testid="lazy-input"
            />
          </label>
          <p class="type-body-01">
            처음 펼칠 때 생성되고 다시 접어도 입력과 DOM은 유지됩니다.
          </p>
        </div>
      </AccordionItem>
      <AccordionItem ariaLabel="시각 제목 없이 접근성 이름을 제공한 항목">
        <p>ariaLabel만 전달한 헤더의 접근성 이름을 확인합니다.</p>
      </AccordionItem>
      {#each extraItems as item (item)}
        <AccordionItem
          title={`동적 항목 ${item}`}
          open
          ontoggle={(event) => record(`동적 ${item}`, event)}
        >
          <p>
            추가된 항목은 열린 상태로 시작합니다. single 모드에서는 다른 항목을
            접습니다.
          </p>
        </AccordionItem>
      {/each}
    </Accordion>
  </section>

  <section class="grid min-inline-0 gap-06" aria-labelledby="accordion-sizes">
    <h2 id="accordion-sizes" class="type-heading-03">모든 크기와 정렬</h2>
    {#each ["sm", "md", "lg", "xl"] as variant (variant)}
      <div class="grid gap-05">
        <h3 class="type-heading-02">{variant}</h3>
        {#each ["end", "start"] as alignment (alignment)}
          <Accordion
            size={variant as AccordionSize}
            align={alignment as AccordionAlign}
            aria-label={`${variant} ${alignment}`}
          >
            <AccordionItem title={`${variant} ${alignment} 기본 항목`} open>
              <p>원본 크기와 정렬에 따라 제목, 아이콘과 내용이 배치됩니다.</p>
            </AccordionItem>
            <AccordionItem
              title="긴 한국어 제목이 여러 줄에 걸쳐 이어져도 제목과 아이콘이 겹치지 않고 전체 내용이 자연스럽게 보여야 하는 항목"
            >
              <p>
                긴 문구에서도 내용을 잘라 숨기거나 내부 가로 스크롤을 만들지
                않습니다.
              </p>
            </AccordionItem>
            <AccordionItem title="비활성 항목" disabled
              ><p>접힌 상태를 유지합니다.</p></AccordionItem
            >
          </Accordion>
        {/each}
      </div>
    {/each}
  </section>

  <section
    class="grid min-inline-0 gap-06"
    aria-labelledby="accordion-flush-title"
  >
    <h2 id="accordion-flush-title" class="type-heading-03">Flush와 중첩</h2>
    <Accordion flush aria-label="Flush 끝 정렬">
      <AccordionItem title="Flush 끝 정렬" open
        ><p>테두리만 원본의 양쪽 안쪽 여백에 맞춥니다.</p></AccordionItem
      >
      <AccordionItem title="Flush 비활성 항목" disabled
        ><p>비활성</p></AccordionItem
      >
    </Accordion>
    <Accordion flush align="start" aria-label="Flush 시작 정렬">
      <AccordionItem title="시작 정렬에서는 Flush가 적용되지 않습니다" open
        ><p>원본의 조건을 유지합니다.</p></AccordionItem
      >
    </Accordion>
    <Accordion type="single" aria-label="바깥 중첩 목록">
      <AccordionItem title="중첩 아코디언 부모" open>
        <Accordion type="single" aria-label="안쪽 중첩 목록">
          <AccordionItem title="안쪽 첫 항목" open
            ><p>바깥의 펼침 상태와 독립적으로 동작합니다.</p></AccordionItem
          >
          <AccordionItem title="안쪽 둘째 항목"
            ><p>안쪽의 첫 항목만 닫습니다.</p></AccordionItem
          >
        </Accordion>
      </AccordionItem>
      <AccordionItem title="바깥 둘째 항목"
        ><p>부모 패널을 닫습니다.</p></AccordionItem
      >
    </Accordion>
  </section>

  <section
    class="grid min-inline-0 gap-06"
    aria-labelledby="accordion-skeleton-title"
  >
    <h2 id="accordion-skeleton-title" class="type-heading-03">
      Skeleton 전체 변형
    </h2>
    {#each ["sm", "md", "lg", "xl"] as variant (variant)}
      <div class="grid gap-05">
        <h3 class="type-heading-02">
          {variant} 열린 기본형 / 닫힌 시작 정렬 / 열린 Flush
        </h3>
        <AccordionSkeleton
          size={variant as AccordionSize}
          count={3}
          aria-label={`${variant} 기본 skeleton`}
        />
        <AccordionSkeleton
          size={variant as AccordionSize}
          count={2}
          align="start"
          open={false}
          aria-label={`${variant} 시작 skeleton`}
        />
        <AccordionSkeleton
          size={variant as AccordionSize}
          count={2}
          flush
          aria-label={`${variant} flush skeleton`}
        />
      </div>
    {/each}
    <AccordionSkeleton count={0} open={false} aria-label="항목 없는 skeleton" />
  </section>
</div>
