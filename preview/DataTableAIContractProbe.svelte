<script lang="ts">
  import TableContainer from "graphite-ui/TableContainer.svelte";
  import Table from "graphite-ui/Table.svelte";
  import TableHead from "graphite-ui/TableHead.svelte";
  import TableBody from "graphite-ui/TableBody.svelte";
  import TableHeader from "graphite-ui/TableHeader.svelte";
  import TableRow from "graphite-ui/TableRow.svelte";
  import TableCell from "graphite-ui/TableCell.svelte";
  import TableDecoratorRow from "graphite-ui/TableDecoratorRow.svelte";
  import TableSlugRow from "graphite-ui/TableSlugRow.svelte";
  import TableExpandRow from "graphite-ui/TableExpandRow.svelte";
  import TableExpandedRow from "graphite-ui/TableExpandedRow.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  let {
    item,
  }: {
    item: {
      kind: string;
      mode: string;
      aiEnabled?: boolean;
      sortable?: boolean;
      selected?: boolean;
      expanded?: boolean;
      column?: boolean;
    };
  } = $props();
</script>

{#snippet label(name = "AI", inline = false)}<AILabel
    size={inline ? "md" : "lg"}
    kind={inline ? "inline" : "default"}
    aiText={name}
    slugLabel="생성 근거"
    ><AILabelContent><p>AI 근거</p></AILabelContent></AILabel
  >{/snippet}
{#snippet candidate()}{#if item.mode === "generic"}<span>일반 장식</span
    >{:else}{@render label()}{/if}{/snippet}
{#snippet older()}{#if item.mode === "slug-text"}길이가 긴 장식 텍스트를 행의
    너비에 반영하지 않는다{:else if item.mode === "slug-generic"}<span
      >일반 장식</span
    >{:else if item.mode === "slug-mixed"}앞<span>중간</span
    >뒤{:else if item.mode !== "slug-empty"}{@render label(
      "이전 AI",
    )}{/if}{/snippet}
{#snippet rowDecorator()}{#if ["slug", "both", "slug-text", "slug-generic", "slug-empty", "slug-mixed"].includes(item.mode)}<TableSlugRow
      slug={older}
    />{:else}<TableDecoratorRow
      decorator={item.mode === "none" ? undefined : candidate}
    />{/if}{/snippet}
{#snippet baseTable()}<Table
    ><TableBody><TableRow><TableCell>값</TableCell></TableRow></TableBody
    ></Table
  >{/snippet}
{#if item.kind === "container"}<TableContainer
    title="표"
    description="설명"
    aiEnabled={item.aiEnabled}
    decorator={item.mode === "none" ? undefined : candidate}
    >{@render baseTable()}</TableContainer
  >
{:else if item.kind === "header"}<Table
    ><TableHead
      ><TableRow
        ><TableHeader
          id="head"
          sortable={item.sortable}
          decorator={item.mode === "none" ? undefined : candidate}
          slug={[
            "slug",
            "both",
            "slug-text",
            "slug-generic",
            "slug-empty",
          ].includes(item.mode)
            ? older
            : undefined}>열</TableHeader
        ></TableRow
      ></TableHead
    ></Table
  >
{:else if item.kind === "row"}<Table
    ><TableBody
      ><TableRow isSelected={item.selected}
        >{@render rowDecorator()}<TableCell>값</TableCell></TableRow
      ></TableBody
    ></Table
  >
{:else if item.kind === "expand"}<Table
    ><TableBody
      ><TableExpandRow
        isExpanded={item.expanded}
        isSelected={item.selected}
        aria-label="행 펼침"
        aria-controls="expanded"
        expandHeader="expand"
        onexpand={() => {}}
        decorator={rowDecorator}><TableCell>값</TableCell></TableExpandRow
      ><TableExpandedRow id="expanded" colSpan={3}><p>상세</p></TableExpandedRow
      ></TableBody
    ></Table
  >
{:else if item.kind === "cell"}<Table
    ><TableBody
      ><TableRow
        ><TableCell hasAILabelHeader={item.column}
          >{#if item.mode === "inline"}{@render label(
              "AI",
              true,
            )}{/if}값</TableCell
        ></TableRow
      ></TableBody
    ></Table
  >{/if}
