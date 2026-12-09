<script lang="ts">
  import Tag from "graphite-ui/Tag.svelte";
  import TagAIContractProbe from "./TagAIContractProbe.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import Button from "graphite-ui/Button.svelte";
  import { tagColors, type TagSize } from "graphite-ui/tag-styles.js";
  let closeCount = $state(0);
  let applyCount = $state(0);
  let labelClicks = $state(0);
  let disabled = $state(false);
  let mode = $state("decorator");
  let size = $state<TagSize>("default");
  let show = $state(true);
</script>

{#snippet ai()}<AILabel size="xl" kind="default" slugLabel="분류 설명">
    <AILabelContent>
      <p>이 분류는 입력 내용을 바탕으로 AI가 제안했습니다.</p>
      <AILabelActions
        ><Button layout="inline" size="small" onclick={() => (applyCount += 1)}
          >분류 확인</Button
        ></AILabelActions
      >
    </AILabelContent>
  </AILabel>{/snippet}
<section data-form-spacing="compact">
  <h2 class="type-heading-02">Tag AI 변형</h2>
  <div data-form-spacing="compact" class="flex flex-wrap items-center">
    <label
      >크기<select aria-label="Tag AI 크기" bind:value={size}
        ><option>sm</option><option>default</option><option>lg</option></select
      ></label
    >
    <label
      >전달 방식<select aria-label="Tag AI 방식" bind:value={mode}
        ><option>decorator</option><option>slug</option><option>both</option
        ><option>generic</option><option>generic-text</option><option
          >wrapped</option
        ><option>none</option></select
      ></label
    >
    <label><input type="checkbox" bind:checked={disabled} />필터 비활성</label>
    <label><input type="checkbox" bind:checked={show} />표시</label>
  </div>
  <div data-testid="ai-tag-colors" class="flex flex-wrap gap-05 items-start">
    {#each Object.keys(tagColors) as color (color)}
      <Tag
        type={color as keyof typeof tagColors}
        {size}
        decorator={ai}
        data-color={color}>{color}</Tag
      >
    {/each}
  </div>
  <div data-testid="filter-ai-tag">
    <Tag
      type="purple"
      filter
      {disabled}
      {size}
      title="AI 분류 해제"
      decorator={ai}
      onclose={() => (closeCount += 1)}
      onclick={() => (labelClicks += 1)}>필터 분류</Tag
    >
  </div>
  <div data-testid="ai-probe">
    {#if show}<TagAIContractProbe
        {mode}
        tagProps={{ size, type: "cyan" }}
        nested
      />{/if}
  </div>
  <div class="flex flex-wrap gap-05" data-testid="interactive-ai-tags">
    <Tag interactive decorator={ai}>버튼 분류</Tag>
    <Tag href="#tag-ai-outside" decorator={ai}>링크 분류</Tag>
    <Tag skeleton decorator={ai}>대기 분류</Tag>
    <Tag class="cds--tag--selectable" decorator={ai}>선택형 표시</Tag>
  </div>
  <button type="button" id="tag-ai-outside" data-testid="tag-ai-outside"
    >바깥 포커스</button
  >
  <output data-testid="tag-ai-state"
    >{JSON.stringify({ closeCount, applyCount, labelClicks })}</output
  >
</section>
