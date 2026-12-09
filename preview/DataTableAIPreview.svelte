<script lang="ts">
  import TableContainer from "graphite-ui/TableContainer.svelte";
  import Table from "graphite-ui/Table.svelte";
  import TableHead from "graphite-ui/TableHead.svelte";
  import TableHeader from "graphite-ui/TableHeader.svelte";
  import TableBody from "graphite-ui/TableBody.svelte";
  import TableRow from "graphite-ui/TableRow.svelte";
  import TableCell from "graphite-ui/TableCell.svelte";
  import TableDecoratorRow from "graphite-ui/TableDecoratorRow.svelte";
  import TableSlugRow from "graphite-ui/TableSlugRow.svelte";
  import TableExpandRow from "graphite-ui/TableExpandRow.svelte";
  import TableExpandedRow from "graphite-ui/TableExpandedRow.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import Checkbox from "graphite-ui/Checkbox.svelte";
  import RadioButton from "graphite-ui/RadioButton.svelte";
  import type {
    DataTableDirection,
    DataTableSize,
  } from "graphite-ui/data-table.js";
  let mode = $state("row");
  let rowKind = $state("expand");
  let parentLast = $state(false);
  let size = $state<DataTableSize>("md");
  let selection = $state("checkbox");
  let expanded = $state(false),
    selected = $state(false),
    mounted = $state(true),
    generic = $state(false),
    slugText = $state(false),
    slugMixed = $state(false),
    slug = $state(false),
    title = $state(true),
    zebra = $state(false);
  let sort = $state<DataTableDirection>("none");
  let actions = $state(0),
    expandCalls = $state(0),
    nativeClicks = $state(0);
  const control =
    "border border-border-strong px-04 py-03 bg-layer text-text-primary focus:outline-2 focus:outline-focus";
</script>

{#snippet label(text = "AI", inline = false)}
  <AILabel
    size={inline ? "md" : "lg"}
    kind={inline ? "inline" : "default"}
    aiText={text}
    slugLabel="생성 근거"
    align="bottom-start"
    ><AILabelContent
      ><p>AI가 표시한 값의 근거</p>
      <AILabelActions
        ><button type="button" class={control} onclick={() => actions++}
          >근거 행동</button
        ><button type="button" class={control} onclick={() => (mounted = false)}
          >열린 표 제거</button
        ></AILabelActions
      ></AILabelContent
    ></AILabel
  >
{/snippet}
{#snippet candidate()}{#if slugMixed}앞<span>중간</span
    >뒤{:else if slugText}길이가 긴 장식 텍스트를 행의 너비에 반영하지 않는다{:else if generic}<span
      data-testid="table-ai-generic">일반 장식</span
    >{:else}{@render label()}{/if}{/snippet}
{#snippet rowDecorator()}{#if slug}<TableSlugRow
      >{#snippet slug()}{@render candidate()}{/snippet}</TableSlugRow
    >{:else}<TableDecoratorRow decorator={candidate} />{/if}{/snippet}
{#snippet selectCell()}{#if selection !== "none"}<TableCell
      data-table-selection-cell
      >{#if selection === "radio"}<RadioButton
          name="table-ai-radio"
          value="row"
          labelText="AI 행 선택"
          hideLabel
          bind:checked={selected}
        />{:else}<Checkbox
          labelText="AI 행 선택"
          hideLabel
          noMargin
          bind:checked={selected}
        />{/if}</TableCell
    >{/if}{/snippet}
{#snippet cells()}{@render selectCell()}<TableCell
    hasAILabelHeader={mode === "column"}><span>첫 값</span></TableCell
  ><TableCell
    >{#if mode === "cell"}{@render label("AI", true)}{/if}<span>둘째 값</span
    ></TableCell
  >{/snippet}

{#snippet normalRow()}<TableRow data-testid="table-ai-normal"
    >{#if mode === "row"}<TableDecoratorRow
      />{/if}{#if rowKind === "expand"}<TableCell
      ></TableCell>{/if}{#if selection !== "none"}<TableCell
      ></TableCell>{/if}<TableCell hasAILabelHeader={mode === "column"}
      >일반 값</TableCell
    ><TableCell>다른 값</TableCell></TableRow
  >{/snippet}

<section
  data-form-spacing="compact"
  class="inline-full min-inline-0"
  aria-label="Data table AI 검증"
>
  <h2 class="type-heading-02">Table 조합의 AI 표시</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      >행 조합<select aria-label="행 조합" bind:value={rowKind}
        ><option value="expand">확장 행</option><option value="regular"
          >일반 행</option
        ></select
      ></label
    >
    <label
      >AI 범위<select aria-label="AI 범위" bind:value={mode}
        ><option value="none">없음</option><option value="table">전체 표</option
        ><option value="row">행</option><option value="column">열</option
        ><option value="cell">셀</option></select
      ></label
    >
    <label
      >표 크기<select aria-label="AI 표 크기" bind:value={size}
        ><option value="xs">xs</option><option value="sm">sm</option><option
          value="md">md</option
        ><option value="lg">lg</option><option value="xl">xl</option></select
      ></label
    >
    <label
      >선택<select aria-label="AI 표 선택 방식" bind:value={selection}
        ><option value="none">없음</option><option value="checkbox"
          >체크박스</option
        ><option value="radio">라디오</option></select
      ></label
    >
    <label
      ><input type="checkbox" bind:checked={parentLast} />대상 행을 뒤로</label
    >
    <label><input type="checkbox" bind:checked={generic} />일반 장식</label
    ><label><input type="checkbox" bind:checked={slugText} />문자열 장식</label
    ><label><input type="checkbox" bind:checked={slugMixed} />혼합 장식</label
    ><label><input type="checkbox" bind:checked={slug} />이전 slug</label><label
      ><input type="checkbox" bind:checked={title} />표 제목</label
    ><label><input type="checkbox" bind:checked={zebra} />교차 행 색</label
    ><label><input type="checkbox" bind:checked={mounted} />표 표시</label>
  </div>
  <button type="button" class={control} onclick={() => (expanded = !expanded)}
    >외부 펼침 전환</button
  >
  <button type="button" class={control} onclick={() => (selected = !selected)}
    >외부 선택 전환</button
  >
  <button type="button" class={control} data-testid="table-ai-before"
    >표 앞</button
  >
  {#if mounted}<div
      data-testid="table-ai-frame"
      class="inline-full min-inline-0"
      onclick={() => nativeClicks++}
      role="presentation"
    >
      <TableContainer
        aiEnabled={mode === "table"}
        title={title ? "AI 표" : ""}
        description={title ? "표의 생성 범위를 확인한다" : ""}
        decorator={mode === "table" ? candidate : undefined}
      >
        <Table {size} {zebra} sortable>
          <TableHead
            ><TableRow
              >{#if mode === "row"}<th scope="col"
                ></th>{/if}{#if rowKind === "expand"}<th
                  scope="col"
                  id="table-ai-expand">펼침</th
                >{/if}{#if selection !== "none"}<th scope="col">선택</th
                >{/if}<TableHeader
                id="table-ai-first"
                sortable
                active={sort !== "none"}
                sortDirection={sort}
                decorator={mode === "column" && !slug ? candidate : undefined}
                slug={mode === "column" && slug ? candidate : undefined}
                onclick={() =>
                  (sort =
                    sort === "none"
                      ? "ascending"
                      : sort === "ascending"
                        ? "descending"
                        : "none")}>첫 열</TableHeader
              ><TableHeader id="table-ai-second" columnAlign="end"
                >둘째 열</TableHeader
              ></TableRow
            ></TableHead
          >
          <TableBody>
            {#if parentLast}{@render normalRow()}{/if}
            {#if rowKind === "regular"}<TableRow
                data-testid="table-ai-parent"
                isSelected={selected}
                >{#if mode === "row"}{@render rowDecorator()}{/if}{@render cells()}</TableRow
              >{:else}
              <TableExpandRow
                data-testid="table-ai-parent"
                aria-label="행 펼침"
                aria-controls="table-ai-expanded"
                expandHeader="table-ai-expand"
                isExpanded={expanded}
                isSelected={selected}
                onexpand={() => {
                  expanded = !expanded;
                  expandCalls++;
                }}
                decorator={mode === "row" ? rowDecorator : undefined}
                >{@render cells()}</TableExpandRow
              >
              <TableExpandedRow
                id="table-ai-expanded"
                colSpan={3 +
                  Number(selection !== "none") +
                  Number(mode === "row")}
                ><p>펼친 상세 내용</p>
                <button type="button" class={control}>상세 행동</button
                ></TableExpandedRow
              >
            {/if}{#if !parentLast}{@render normalRow()}{/if}
          </TableBody>
        </Table>
      </TableContainer>
    </div>{/if}
  <button type="button" class={control} data-testid="table-ai-after"
    >표 뒤</button
  >
  <output data-testid="table-ai-state" class="block wrap-anywhere"
    >{JSON.stringify({
      mode,
      rowKind,
      parentLast,
      size,
      selection,
      expanded,
      selected,
      generic,
      slugText,
      slugMixed,
      slug,
      sort,
      actions,
      expandCalls,
      nativeClicks,
    })}</output
  >
</section>
